import crypto from 'node:crypto';
import { NextRequest, NextResponse } from 'next/server';
import type { RowDataPacket } from 'mysql2';
import { db } from '@/lib/db';

export const dynamic = 'force-dynamic';

interface ToolRow extends RowDataPacket {
  slug: string;
  affiliate_url: string;
  subid_param: string | null;
}

export async function GET(
  req: NextRequest,
  { params }: { params: Promise<{ slug: string }> }
) {
  const { slug } = await params;
  const searchParams = req.nextUrl.searchParams;
  const sourcePage = (searchParams.get('from') || 'unknown').slice(0, 255);
  const ctaPlacement = (searchParams.get('pos') || 'default').slice(0, 80);

  let tool: ToolRow | undefined;

  try {
    const [rows] = await db.execute<ToolRow[]>(
      'SELECT slug, affiliate_url, subid_param FROM tools WHERE slug = ? AND is_active = 1 LIMIT 1',
      [slug]
    );
    tool = rows[0];
  } catch (error) {
    console.error('[affiliate-redirect] Failed to query tool:', error);
    const fallback = NextResponse.redirect(new URL('/', req.url), { status: 302 });
    fallback.headers.set('X-Robots-Tag', 'noindex, nofollow');
    fallback.headers.set('Cache-Control', 'no-store');
    return fallback;
  }

  if (!tool) {
    const fallback = NextResponse.redirect(new URL('/', req.url), { status: 302 });
    fallback.headers.set('X-Robots-Tag', 'noindex, nofollow');
    fallback.headers.set('Cache-Control', 'no-store');
    return fallback;
  }

  const clickId = crypto.randomUUID();
  const referrer = req.headers.get('referer')?.slice(0, 500) || null;
  const country =
    req.headers.get('cf-ipcountry')?.slice(0, 10) ||
    req.headers.get('x-vercel-ip-country')?.slice(0, 10) ||
    null;
  const userAgent = req.headers.get('user-agent')?.slice(0, 255) || null;

  try {
    await db.execute(
      `INSERT INTO affiliate_clicks (id, tool_slug, source_page, cta_placement, referrer, country, user_agent)
       VALUES (?, ?, ?, ?, ?, ?, ?)`,
      [clickId, tool.slug, sourcePage, ctaPlacement, referrer, country, userAgent]
    );
  } catch (error) {
    console.error('[affiliate-redirect] Failed to log click:', error);
  }

  const targetUrl = new URL(tool.affiliate_url);
  if (tool.subid_param) {
    targetUrl.searchParams.set(tool.subid_param, clickId);
  }

  const res = NextResponse.redirect(targetUrl.toString(), { status: 302 });
  res.headers.set('X-Robots-Tag', 'noindex, nofollow');
  res.headers.set('Cache-Control', 'no-store');
  return res;
}
