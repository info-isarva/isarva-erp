import { NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';
import { verifyAdminRequest } from '../../../lib/admin-auth';

export const dynamic = 'force-dynamic';

const ALLOWED_EXTENSIONS = {
  'image/jpeg': ['.jpg', '.jpeg'],
  'image/png': ['.png'],
  'image/webp': ['.webp'],
  'image/gif': ['.gif'],
  'image/avif': ['.avif'],
};

function matchesImageMagicBytes(buffer, mimeType) {
  if (!buffer || buffer.length < 12) return false;
  switch (mimeType) {
    case 'image/jpeg':
      return buffer[0] === 0xff && buffer[1] === 0xd8 && buffer[2] === 0xff;
    case 'image/png':
      return (
        buffer[0] === 0x89 &&
        buffer[1] === 0x50 &&
        buffer[2] === 0x4e &&
        buffer[3] === 0x47 &&
        buffer[4] === 0x0d &&
        buffer[5] === 0x0a &&
        buffer[6] === 0x1a &&
        buffer[7] === 0x0a
      );
    case 'image/gif':
      return (
        buffer[0] === 0x47 &&
        buffer[1] === 0x49 &&
        buffer[2] === 0x46 &&
        buffer[3] === 0x38
      );
    case 'image/webp':
      return (
        buffer.subarray(0, 4).toString('ascii') === 'RIFF' &&
        buffer.subarray(8, 12).toString('ascii') === 'WEBP'
      );
    case 'image/avif':
      return (
        buffer.subarray(4, 8).toString('ascii') === 'ftyp' &&
        ['avif', 'avis', 'mif1'].includes(buffer.subarray(8, 12).toString('ascii'))
      );
    default:
      return false;
  }
}

export async function POST(request) {
  try {
    if (!(await verifyAdminRequest(request))) {
      return NextResponse.json(
        { success: false, error: 'Unauthorized: Invalid Admin Session' },
        { status: 401 }
      );
    }

    const formData = await request.formData();
    const file = formData.get('file');

    if (!file || typeof file === 'string') {
      return NextResponse.json(
        { success: false, error: 'No file provided' },
        { status: 400 }
      );
    }

    // SVG is intentionally disallowed to prevent stored XSS scripts
    if (!ALLOWED_EXTENSIONS[file.type]) {
      return NextResponse.json(
        { success: false, error: 'Invalid file format. Please upload JPG, PNG, WebP, GIF, or AVIF.' },
        { status: 400 }
      );
    }

    // Limit to 10MB
    const MAX_SIZE = 10 * 1024 * 1024;
    if (file.size > MAX_SIZE) {
      return NextResponse.json(
        { success: false, error: 'File size exceeds 10MB limit.' },
        { status: 400 }
      );
    }

    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);

    if (!matchesImageMagicBytes(buffer, file.type)) {
      return NextResponse.json(
        { success: false, error: 'File content does not match the declared image format.' },
        { status: 400 }
      );
    }

    // Sanitize filename & enforce safe extension matching the validated MIME type
    const originalName = file.name || 'image';
    const rawExt = path.extname(originalName).toLowerCase();
    const allowedExts = ALLOWED_EXTENSIONS[file.type];
    const safeExt = allowedExts.includes(rawExt) ? rawExt : allowedExts[0];
    const baseName = path.basename(originalName, rawExt)
      .toLowerCase()
      .replace(/[^a-z0-9_-]/g, '-')
      .replace(/-+/g, '-')
      .slice(0, 40);
    const uniqueFileName = `${baseName || 'upload'}-${Date.now()}${safeExt}`;

    try {
      const uploadDir = path.join(process.cwd(), 'public', 'uploads');
      if (!fs.existsSync(uploadDir)) {
        await fs.promises.mkdir(uploadDir, { recursive: true });
      }
      const filePath = path.join(uploadDir, uniqueFileName);
      await fs.promises.writeFile(filePath, buffer);

      return NextResponse.json({
        success: true,
        url: `/uploads/${uniqueFileName}`,
        fileName: uniqueFileName,
      });
    } catch (fsErr) {
      // In read-only serverless environments, fallback to data URL
      console.warn('Filesystem write failed, falling back to base64 Data URL:', fsErr);
      const base64 = buffer.toString('base64');
      const dataUrl = `data:${file.type};base64,${base64}`;
      return NextResponse.json({
        success: true,
        url: dataUrl,
        fileName: uniqueFileName,
      });
    }
  } catch (error) {
    console.error('Upload error:', error);
    return NextResponse.json(
      { success: false, error: 'File upload failed' },
      { status: 500 }
    );
  }
}
