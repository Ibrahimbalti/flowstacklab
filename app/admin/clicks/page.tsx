import type { Metadata } from 'next';
import {
  Activity,
  AlertTriangle,
  DollarSign,
  ExternalLink,
  MousePointerClick,
  TrendingUp,
} from 'lucide-react';
import { AdminToolsManager } from '@/components/AdminToolsManager';
import { db } from '@/lib/db';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Admin Click & Conversion Analytics',
  robots: {
    index: false,
    follow: false,
  },
};

interface SummaryRow {
  total_clicks: string;
  clicks_7d: string;
  total_conversions: string;
  total_commission_usd: string;
}

interface ToolStatsRow {
  slug: string;
  name: string;
  affiliate_network: string;
  affiliate_url: string;
  subid_param: string | null;
  is_active: boolean;
  click_count: string;
  conversion_count: string;
  commission_usd: string;
}

interface SourcePageRow {
  source_page: string;
  click_count: string;
  conversion_count: string;
  commission_usd: string;
}

interface RecentClickRow {
  id: string;
  tool_slug: string;
  source_page: string | null;
  cta_placement: string | null;
  country: string | null;
  created_at: Date;
}

interface RecentConversionRow {
  id: string;
  tool_slug: string;
  external_transaction_id: string;
  commission_usd: string;
  status: string;
  created_at: Date;
}

function formatDateTime(value: Date | string): string {
  const date = value instanceof Date ? value : new Date(value);
  return date.toLocaleString('en-US', {
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

function formatUsd(value: string | number): string {
  const num = Number(value || 0);
  return `$${num.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
}

export default async function AdminClicksPage() {
  let dbError: string | null = null;
  let summary: SummaryRow = {
    total_clicks: '0',
    clicks_7d: '0',
    total_conversions: '0',
    total_commission_usd: '0',
  };
  let toolStats: ToolStatsRow[] = [];
  let topPages: SourcePageRow[] = [];
  let recentClicks: RecentClickRow[] = [];
  let recentConversions: RecentConversionRow[] = [];

  try {
    const [summaryRes, toolRes, pagesRes, clicksRes, conversionsRes] = await Promise.all([
      db.query<SummaryRow>(`
        SELECT
          (SELECT COUNT(*) FROM affiliate_clicks) AS total_clicks,
          (SELECT COUNT(*) FROM affiliate_clicks WHERE created_at >= NOW() - INTERVAL '7 days') AS clicks_7d,
          (SELECT COUNT(*) FROM affiliate_conversions) AS total_conversions,
          (SELECT COALESCE(SUM(commission_usd), 0) FROM affiliate_conversions WHERE status <> 'reversed') AS total_commission_usd
      `),
      db.query<ToolStatsRow>(`
        SELECT
          t.slug,
          t.name,
          t.affiliate_network,
          t.affiliate_url,
          t.subid_param,
          t.is_active,
          COALESCE(cl.click_count, 0) AS click_count,
          COALESCE(cv.conversion_count, 0) AS conversion_count,
          COALESCE(cv.commission_usd, 0) AS commission_usd
        FROM tools t
        LEFT JOIN (
          SELECT tool_slug, COUNT(*) AS click_count
          FROM affiliate_clicks
          GROUP BY tool_slug
        ) cl ON cl.tool_slug = t.slug
        LEFT JOIN (
          SELECT
            tool_slug,
            COUNT(*) AS conversion_count,
            SUM(CASE WHEN status <> 'reversed' THEN commission_usd ELSE 0 END) AS commission_usd
          FROM affiliate_conversions
          GROUP BY tool_slug
        ) cv ON cv.tool_slug = t.slug
        ORDER BY COALESCE(cl.click_count, 0) DESC, t.slug ASC
      `),
      db.query<SourcePageRow>(`
        SELECT
          COALESCE(c.source_page, 'unknown') AS source_page,
          COUNT(DISTINCT c.id) AS click_count,
          COUNT(DISTINCT conv.id) AS conversion_count,
          COALESCE(SUM(CASE WHEN conv.status <> 'reversed' THEN conv.commission_usd ELSE 0 END), 0) AS commission_usd
        FROM affiliate_clicks c
        LEFT JOIN affiliate_conversions conv ON conv.click_id = c.id
        GROUP BY COALESCE(c.source_page, 'unknown')
        ORDER BY conversion_count DESC, click_count DESC
        LIMIT 15
      `),
      db.query<RecentClickRow>(`
        SELECT id, tool_slug, source_page, cta_placement, country, created_at
        FROM affiliate_clicks
        ORDER BY created_at DESC
        LIMIT 30
      `),
      db.query<RecentConversionRow>(`
        SELECT id, tool_slug, external_transaction_id, commission_usd, status, created_at
        FROM affiliate_conversions
        ORDER BY created_at DESC
        LIMIT 20
      `),
    ]);

    if (summaryRes.rows[0]) {
      summary = summaryRes.rows[0];
    }
    toolStats = toolRes.rows;
    topPages = pagesRes.rows;
    recentClicks = clicksRes.rows;
    recentConversions = conversionsRes.rows;
  } catch (error) {
    dbError = error instanceof Error ? error.message : 'Unable to connect to PostgreSQL database.';
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-12">
      <header className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-6">
        <div>
          <span className="inline-flex items-center rounded-full border border-slate-200 bg-slate-100 px-2.5 py-0.5 text-[11px] font-semibold text-slate-700">
            Internal Analytics · HTTP Basic Auth
          </span>
          <h1 className="mt-2 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
            Affiliate Clicks &amp; Conversions
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Live PostgreSQL telemetry from <code>affiliate_clicks</code> and{' '}
            <code>affiliate_conversions</code>.
          </p>
        </div>
      </header>

      {dbError ? (
        <div className="mt-8 flex items-start gap-3 rounded-xl border border-amber-200 bg-amber-50 p-5 text-sm text-amber-950">
          <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-amber-600" aria-hidden="true" />
          <div>
            <p className="font-bold">Database Query Failed</p>
            <p className="mt-1 text-xs text-amber-900">{dbError}</p>
            <p className="mt-2 text-xs text-amber-800">
              Confirm <code>DATABASE_URL</code> is set and run <code>npm run db:init</code> to
              verify the PostgreSQL schema.
            </p>
          </div>
        </div>
      ) : (
        <div className="mt-8 space-y-10">
          {/* KPI Summary Cards */}
          <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs">
              <div className="flex items-center justify-between text-xs font-medium text-slate-500">
                <span>Total Outbound Clicks</span>
                <MousePointerClick className="h-4 w-4 text-blue-600" aria-hidden="true" />
              </div>
              <p className="mt-2 text-3xl font-extrabold text-slate-900">
                {Number(summary.total_clicks).toLocaleString()}
              </p>
            </div>

            <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs">
              <div className="flex items-center justify-between text-xs font-medium text-slate-500">
                <span>Clicks (Last 7 Days)</span>
                <Activity className="h-4 w-4 text-emerald-600" aria-hidden="true" />
              </div>
              <p className="mt-2 text-3xl font-extrabold text-slate-900">
                {Number(summary.clicks_7d).toLocaleString()}
              </p>
            </div>

            <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs">
              <div className="flex items-center justify-between text-xs font-medium text-slate-500">
                <span>Tracked Conversions</span>
                <TrendingUp className="h-4 w-4 text-blue-600" aria-hidden="true" />
              </div>
              <p className="mt-2 text-3xl font-extrabold text-slate-900">
                {Number(summary.total_conversions).toLocaleString()}
              </p>
            </div>

            <div className="rounded-xl border border-emerald-200 bg-emerald-50/50 p-5 shadow-xs">
              <div className="flex items-center justify-between text-xs font-medium text-emerald-800">
                <span>Commission Total (Non-Reversed)</span>
                <DollarSign className="h-4 w-4 text-emerald-700" aria-hidden="true" />
              </div>
              <p className="mt-2 text-3xl font-extrabold text-emerald-950">
                {formatUsd(summary.total_commission_usd)}
              </p>
            </div>
          </section>

          {/* Manage Affiliate Links (Live PostgreSQL Editor) */}
          <AdminToolsManager
            initialTools={toolStats.map((t) => ({
              slug: t.slug,
              name: t.name,
              affiliate_network: t.affiliate_network,
              affiliate_url: t.affiliate_url,
              subid_param: t.subid_param,
              is_active: t.is_active,
            }))}
          />

          {/* Performance by Tool & Top Source Pages */}
          <section className="grid gap-8 lg:grid-cols-2">
            <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xs">
              <div className="border-b border-slate-200 bg-slate-50 px-5 py-3.5">
                <h2 className="text-sm font-bold text-slate-900">Clicks by Partner Tool</h2>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className="border-b border-slate-200 bg-slate-50/50 text-slate-500">
                    <tr>
                      <th className="px-4 py-2.5 font-semibold">Tool Slug</th>
                      <th className="px-4 py-2.5 font-semibold">Network</th>
                      <th className="px-4 py-2.5 text-right font-semibold">Clicks</th>
                      <th className="px-4 py-2.5 text-right font-semibold">Conv.</th>
                      <th className="px-4 py-2.5 text-right font-semibold">Revenue</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {toolStats.map((row) => (
                      <tr key={row.slug} className="hover:bg-slate-50/60">
                        <td className="px-4 py-2.5 font-medium text-slate-900">
                          <div>{row.name}</div>
                          <div className="text-[11px] text-slate-400">/{row.slug}</div>
                        </td>
                        <td className="px-4 py-2.5 text-slate-600">{row.affiliate_network}</td>
                        <td className="px-4 py-2.5 text-right font-semibold text-slate-900">
                          {Number(row.click_count).toLocaleString()}
                        </td>
                        <td className="px-4 py-2.5 text-right text-slate-700">
                          {Number(row.conversion_count).toLocaleString()}
                        </td>
                        <td className="px-4 py-2.5 text-right font-semibold text-emerald-700">
                          {formatUsd(row.commission_usd)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xs">
              <div className="border-b border-slate-200 bg-slate-50 px-5 py-3.5">
                <h2 className="text-sm font-bold text-slate-900">Top Source Pages</h2>
              </div>
              {topPages.length === 0 ? (
                <p className="px-5 py-8 text-center text-xs text-slate-500">
                  No outbound clicks recorded yet. Click any affiliate CTA on the site to verify
                  tracking.
                </p>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead className="border-b border-slate-200 bg-slate-50/50 text-slate-500">
                      <tr>
                        <th className="px-4 py-2.5 font-semibold">Source Page</th>
                        <th className="px-4 py-2.5 text-right font-semibold">Clicks</th>
                        <th className="px-4 py-2.5 text-right font-semibold">Conv.</th>
                        <th className="px-4 py-2.5 text-right font-semibold">Revenue</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {topPages.map((row) => (
                        <tr key={row.source_page} className="hover:bg-slate-50/60">
                          <td className="px-4 py-2.5 font-mono text-[11px] text-slate-800">
                            {row.source_page}
                          </td>
                          <td className="px-4 py-2.5 text-right font-semibold text-slate-900">
                            {Number(row.click_count).toLocaleString()}
                          </td>
                          <td className="px-4 py-2.5 text-right text-slate-700">
                            {Number(row.conversion_count).toLocaleString()}
                          </td>
                          <td className="px-4 py-2.5 text-right font-semibold text-emerald-700">
                            {formatUsd(row.commission_usd)}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </section>

          {/* Recent Outbound Clicks */}
          <section className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xs">
            <div className="flex items-center justify-between border-b border-slate-200 bg-slate-50 px-5 py-3.5">
              <h2 className="text-sm font-bold text-slate-900">
                Recent Outbound Clicks (Latest 30)
              </h2>
              <ExternalLink className="h-4 w-4 text-slate-400" aria-hidden="true" />
            </div>
            {recentClicks.length === 0 ? (
              <p className="px-5 py-8 text-center text-xs text-slate-500">
                No clicks logged yet.
              </p>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className="border-b border-slate-200 bg-slate-50/50 text-slate-500">
                    <tr>
                      <th className="px-4 py-2.5 font-semibold">Time</th>
                      <th className="px-4 py-2.5 font-semibold">Tool</th>
                      <th className="px-4 py-2.5 font-semibold">Source Page</th>
                      <th className="px-4 py-2.5 font-semibold">Placement</th>
                      <th className="px-4 py-2.5 font-semibold">Country</th>
                      <th className="px-4 py-2.5 font-semibold">Click ID</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {recentClicks.map((click) => (
                      <tr key={click.id} className="hover:bg-slate-50/60">
                        <td className="whitespace-nowrap px-4 py-2.5 text-slate-500">
                          {formatDateTime(click.created_at)}
                        </td>
                        <td className="px-4 py-2.5 font-semibold text-blue-700">
                          {click.tool_slug}
                        </td>
                        <td className="px-4 py-2.5 font-mono text-[11px] text-slate-700">
                          {click.source_page || 'unknown'}
                        </td>
                        <td className="px-4 py-2.5 text-slate-600">
                          {click.cta_placement || 'default'}
                        </td>
                        <td className="px-4 py-2.5 text-slate-600">{click.country || '—'}</td>
                        <td className="px-4 py-2.5 font-mono text-[11px] text-slate-400">
                          {click.id.slice(0, 8)}…
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </section>

          {/* Recent Conversion Postbacks */}
          <section className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xs">
            <div className="border-b border-slate-200 bg-slate-50 px-5 py-3.5">
              <h2 className="text-sm font-bold text-slate-900">
                Recent Conversion Webhooks (Latest 20)
              </h2>
            </div>
            {recentConversions.length === 0 ? (
              <p className="px-5 py-8 text-center text-xs text-slate-500">
                No S2S conversion postbacks received yet. Configure PartnerStack / Impact webhooks
                to POST to <code>/api/webhooks/conversions?secret=YOUR_SECRET</code>.
              </p>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className="border-b border-slate-200 bg-slate-50/50 text-slate-500">
                    <tr>
                      <th className="px-4 py-2.5 font-semibold">Time</th>
                      <th className="px-4 py-2.5 font-semibold">Tool</th>
                      <th className="px-4 py-2.5 font-semibold">Transaction ID</th>
                      <th className="px-4 py-2.5 font-semibold">Status</th>
                      <th className="px-4 py-2.5 text-right font-semibold">Commission</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {recentConversions.map((conv) => (
                      <tr key={conv.id} className="hover:bg-slate-50/60">
                        <td className="whitespace-nowrap px-4 py-2.5 text-slate-500">
                          {formatDateTime(conv.created_at)}
                        </td>
                        <td className="px-4 py-2.5 font-semibold text-slate-900">
                          {conv.tool_slug}
                        </td>
                        <td className="px-4 py-2.5 font-mono text-[11px] text-slate-600">
                          {conv.external_transaction_id}
                        </td>
                        <td className="px-4 py-2.5">
                          <span className="inline-flex rounded-full bg-slate-100 px-2 py-0.5 text-[11px] font-semibold text-slate-700">
                            {conv.status}
                          </span>
                        </td>
                        <td className="px-4 py-2.5 text-right font-semibold text-emerald-700">
                          {formatUsd(conv.commission_usd)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </section>
        </div>
      )}
    </div>
  );
}
