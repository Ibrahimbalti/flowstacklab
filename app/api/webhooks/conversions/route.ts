import crypto from 'node:crypto';
import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';

export const dynamic = 'force-dynamic';

function isValidSecret(provided: string | null, expected: string | undefined): boolean {
  if (!provided || !expected) return false;
  const a = Buffer.from(provided);
  const b = Buffer.from(expected);
  if (a.length !== b.length) return false;
  return crypto.timingSafeEqual(a, b);
}

export async function POST(req: NextRequest) {
  const secret = req.nextUrl.searchParams.get('secret');
  if (!isValidSecret(secret, process.env.CONVERSION_WEBHOOK_SECRET)) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  let body: Record<string, unknown>;
  try {
    body = (await req.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json({ error: 'Invalid JSON payload' }, { status: 400 });
  }

  const rawTransactionId = body.transaction_id ?? body.id;
  if (!rawTransactionId) {
    return NextResponse.json(
      { error: 'Missing required field: transaction_id or id' },
      { status: 400 }
    );
  }

  const id = crypto.randomUUID();
  const clickIdRaw = body.subid ?? body.sub_id ?? null;
  const clickId = typeof clickIdRaw === 'string' && clickIdRaw.trim() ? clickIdRaw.trim().slice(0, 36) : null;
  const toolSlug = String(body.tool_slug ?? 'unknown').slice(0, 100);
  const transactionId = String(rawTransactionId).slice(0, 150);
  const parsedCommission = Number(body.commission_usd ?? body.payout ?? 0);
  const commissionUsd = Number.isFinite(parsedCommission) ? parsedCommission : 0;
  const status = String(body.status ?? 'pending').slice(0, 40);

  try {
    await db.execute(
      `INSERT INTO affiliate_conversions
         (id, click_id, tool_slug, external_transaction_id, commission_usd, status, raw_payload)
       VALUES (?, ?, ?, ?, ?, ?, ?)
       ON DUPLICATE KEY UPDATE
         commission_usd = VALUES(commission_usd),
         status = VALUES(status),
         raw_payload = VALUES(raw_payload)`,
      [id, clickId, toolSlug, transactionId, commissionUsd, status, JSON.stringify(body)]
    );

    return NextResponse.json({ ok: true, transaction_id: transactionId });
  } catch (error) {
    console.error('[conversion-webhook] Failed to upsert conversion:', error);
    return NextResponse.json({ error: 'Database write failed' }, { status: 500 });
  }
}
