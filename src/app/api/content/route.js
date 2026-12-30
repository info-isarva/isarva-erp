import { NextResponse } from 'next/server';
import { getContent, updateContent } from '../../../lib/content-store';
import { getDefaultContentForCountry } from '../../../lib/content';
import { verifyAdminRequest } from '../../../lib/admin-auth';

export const dynamic = 'force-dynamic';

export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const country = searchParams.get('country') || 'IN';
  const content = await getContent(country);
  return NextResponse.json({ success: true, country, content });
}

export async function POST(request) {
  try {
    if (!(await verifyAdminRequest(request))) {
      return NextResponse.json(
        { success: false, error: 'Unauthorized: Invalid Admin Session' },
        { status: 401 }
      );
    }

    const { searchParams } = new URL(request.url);
    const country = searchParams.get('country') || undefined;

    if (searchParams.get('action') === 'sync') {
      const targetCountry = (country || 'IN').toUpperCase();
      const defaultContent = getDefaultContentForCountry(targetCountry);
      const updated = await updateContent(defaultContent, targetCountry);
      return NextResponse.json({
        success: true,
        message: `Successfully synced database with ${targetCountry} master content`,
        country: targetCountry,
        content: updated,
      });
    }

    const body = await request.json();
    const targetCountry = country || body.countryCode || 'IN';
    const updated = await updateContent(body, targetCountry);
    return NextResponse.json({ success: true, country: targetCountry, content: updated });
  } catch (error) {
    return NextResponse.json({ success: false, error: 'Failed to update content' }, { status: 500 });
  }
}
