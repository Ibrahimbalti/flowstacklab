import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';

export const dynamic = 'force-dynamic';

interface UpdateToolBody {
  slug?: unknown;
  affiliate_url?: unknown;
  subid_param?: unknown;
  is_active?: unknown;
}

export async function PATCH(req: NextRequest) {
  let body: UpdateToolBody;
  try {
    body = (await req.json()) as UpdateToolBody;
  } catch {
    return NextResponse.json({ error: 'Invalid JSON body' }, { status: 400 });
  }

  const slug = typeof body.slug === 'string' ? body.slug.trim() : '';
  const affiliateUrl = typeof body.affiliate_url === 'string' ? body.affiliate_url.trim() : '';
  const subidRaw = typeof body.subid_param === 'string' ? body.subid_param.trim() : '';
  const subidParam = subidRaw.length > 0 ? subidRaw.slice(0, 50) : null;
  const isActive = typeof body.is_active === 'boolean' ? body.is_active : true;

  if (!slug || !/^[a-z0-9-]+$/.test(slug)) {
    return NextResponse.json({ error: 'Invalid tool slug' }, { status: 400 });
  }

  let parsedUrl: URL;
  try {
    parsedUrl = new URL(affiliateUrl);
  } catch {
    return NextResponse.json(
      { error: 'Please enter a valid full URL starting with https://' },
      { status: 400 }
    );
  }

  if (parsedUrl.protocol !== 'https:' && parsedUrl.protocol !== 'http:') {
    return NextResponse.json(
      { error: 'Affiliate URL must use http:// or https://' },
      { status: 400 }
    );
  }

  try {
    const result = await db.query(
      `UPDATE tools
       SET affiliate_url = $1,
           subid_param = $2,
           is_active = $3
       WHERE slug = $4
       RETURNING slug, affiliate_url, subid_param, is_active`,
      [parsedUrl.toString(), subidParam, isActive, slug]
    );

    if (result.rowCount === 0) {
      return NextResponse.json({ error: `Tool "${slug}" not found` }, { status: 404 });
    }

    return NextResponse.json({ ok: true, tool: result.rows[0] });
  } catch (error) {
    console.error('[admin-tools-update] Failed to update tool:', error);
    return NextResponse.json({ error: 'Database update failed' }, { status: 500 });
  }
}
