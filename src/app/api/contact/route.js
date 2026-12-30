import { NextResponse } from 'next/server';
import { addInquiry } from '../../../lib/content-store';
import { checkRateLimit, getClientIp } from '../../../lib/admin-auth';

export const dynamic = 'force-dynamic';

const CRM_API_URL = process.env.CRM_API_URL || process.env.CRM_WEBHOOK_URL || 'https://crm.isarva.in/api/leads';
const CRM_CATEGORY_ID = parseInt(process.env.CRM_CATEGORY_ID || '1', 10);
const CRM_LEAD_SOURCE = parseInt(process.env.CRM_LEAD_SOURCE || '11', 10);

function cleanField(value, maxLength = 200) {
  return String(value ?? '').trim().slice(0, maxLength);
}

function formatMobileNumber(phone) {
  if (!phone) return '';
  const digitsOnly = String(phone).replace(/\D/g, '');
  if (!digitsOnly) return String(phone);
  if (digitsOnly.length === 10) return `+91${digitsOnly}`;
  if (String(phone).startsWith('+')) return `+${digitsOnly}`;
  return `+${digitsOnly}`;
}

function isValidPhoneNumber(value) {
  const raw = String(value || '').trim();
  if (!raw || !/^[+\d][\d\s\-().]*$/.test(raw)) return false;
  const digits = raw.replace(/\D/g, '');
  if (digits.length < 10 || digits.length > 15) return false;
  if (/^(\d)\1+$/.test(digits)) return false;
  return true;
}

async function sendToCrm(inquiryData) {
  const crmApiKey = process.env.CRM_API_KEY;
  if (!crmApiKey) {
    console.warn('CRM_API_KEY is not configured; skipping external CRM sync.');
    return { success: false, error: 'CRM integration not configured' };
  }

  try {
    const subject = cleanField(inquiryData.subject || inquiryData.product, 120) || 'General Inquiry';
    const payload = {
      title: `Contact Request: ${subject}`,
      description: cleanField(inquiryData.message, 2000),
      organization_name: cleanField(inquiryData.company || inquiryData.name, 160),
      address: cleanField(inquiryData.address, 250),
      website: cleanField(inquiryData.website, 200),
      full_name: cleanField(inquiryData.name, 120),
      email: cleanField(inquiryData.email, 160),
      mobile: formatMobileNumber(inquiryData.phone),
      categories: CRM_CATEGORY_ID,
      lead_source: CRM_LEAD_SOURCE,
    };

    const res = await fetch(CRM_API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
        'X-Api-Key': crmApiKey,
      },
      body: JSON.stringify(payload),
      signal: AbortSignal.timeout(10000),
    });

    const rawText = await res.text();
    let data = null;
    const jsonStart = rawText.indexOf('{');
    const jsonEnd = rawText.lastIndexOf('}');
    if (jsonStart !== -1 && jsonEnd !== -1) {
      try {
        data = JSON.parse(rawText.substring(jsonStart, jsonEnd + 1));
      } catch (e) {
        console.warn('CRM JSON parse warning:', e.message);
      }
    }

    if (!res.ok) {
      if (data?.duplicate && data?.lead) {
        return { success: true, duplicate: true, crmResponse: data };
      }
      console.error('CRM lead API rejected contact:', res.status, rawText.slice(0, 500));
      return { success: false, error: data?.message || `CRM API returned ${res.status}`, crmResponse: data };
    }

    return { success: true, crmResponse: data };
  } catch (err) {
    console.error('Failed to sync contact inquiry to CRM:', err);
    return { success: false, error: err.message };
  }
}

export async function POST(request) {
  try {
    const ip = getClientIp(request);
    const limit = checkRateLimit(`contact:${ip}`, 10, 10 * 60 * 1000);
    if (!limit.allowed) {
      return NextResponse.json(
        { success: false, error: 'Too many requests. Please wait a few minutes and try again.' },
        { status: 429, headers: { 'Retry-After': String(limit.retryAfterSeconds) } }
      );
    }

    const body = await request.json();
    const sanitized = {
      ...body,
      name: cleanField(body?.name, 120),
      email: cleanField(body?.email, 160),
      phone: cleanField(body?.phone, 30),
      company: cleanField(body?.company, 160),
      subject: cleanField(body?.subject, 120),
      product: cleanField(body?.subject || body?.product, 120) || 'Contact Inquiry',
      message: cleanField(body?.message, 2000),
      address: cleanField(body?.address, 250),
      website: cleanField(body?.website, 200),
      source: 'Contact Page Clone',
    };

    if (!sanitized.name || !sanitized.phone) {
      return NextResponse.json({ success: false, error: 'Name and Phone number are required' }, { status: 400 });
    }

    if (!isValidPhoneNumber(sanitized.phone)) {
      return NextResponse.json({ success: false, error: 'Please enter a valid phone number with 10–15 digits' }, { status: 400 });
    }

    // 1. Always record inquiry in PostgreSQL / content-store first
    let newInquiry = null;
    try {
      newInquiry = await addInquiry(sanitized);
    } catch (localErr) {
      console.warn('Local contact inquiry save failed:', localErr.message);
    }

    // 2. Sync to Isarva CRM (best-effort, non-blocking)
    let crmResult = { success: false };
    try {
      crmResult = await sendToCrm(sanitized);
      if (!crmResult.success) {
        console.warn('CRM sync notice (contact inquiry saved locally):', crmResult.error);
      }
    } catch (crmErr) {
      console.warn('CRM sync notice (contact inquiry saved locally):', crmErr.message);
    }

    return NextResponse.json({
      success: true,
      inquiry: newInquiry,
      crmSynced: Boolean(crmResult?.success),
      crmLead: crmResult?.crmResponse?.lead || null,
    });
  } catch (error) {
    console.error('Contact inquiry error:', error);
    return NextResponse.json({ success: false, error: 'Failed to record contact inquiry' }, { status: 500 });
  }
}
