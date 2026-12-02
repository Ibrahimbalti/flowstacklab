'use client';

import { useState } from 'react';
import { Check, ExternalLink, Link2, Save } from 'lucide-react';

export interface AdminToolItem {
  slug: string;
  name: string;
  affiliate_network: string;
  affiliate_url: string;
  subid_param: string | null;
  is_active: boolean;
}

interface RowDraft {
  affiliate_url: string;
  subid_param: string;
  is_active: boolean;
  saving: boolean;
  saved: boolean;
  error: string | null;
}

function isPlaceholderUrl(url: string): boolean {
  return url.includes('replace-with-approved-link');
}

export function AdminToolsManager({ initialTools }: { initialTools: AdminToolItem[] }) {
  const [drafts, setDrafts] = useState<Record<string, RowDraft>>(() => {
    const map: Record<string, RowDraft> = {};
    for (const tool of initialTools) {
      map[tool.slug] = {
        affiliate_url: tool.affiliate_url,
        subid_param: tool.subid_param ?? '',
        is_active: tool.is_active,
        saving: false,
        saved: false,
        error: null,
      };
    }
    return map;
  });

  function updateDraft(slug: string, patch: Partial<RowDraft>) {
    setDrafts((prev) => ({
      ...prev,
      [slug]: {
        ...prev[slug],
        ...patch,
      },
    }));
  }

  async function handleSave(slug: string) {
    const draft = drafts[slug];
    if (!draft) return;

    updateDraft(slug, { saving: true, saved: false, error: null });

    try {
      const res = await fetch('/admin/api/tools', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          slug,
          affiliate_url: draft.affiliate_url,
          subid_param: draft.subid_param,
          is_active: draft.is_active,
        }),
      });

      const data = (await res.json()) as {
        ok?: boolean;
        error?: string;
        tool?: { affiliate_url: string; subid_param: string | null; is_active: boolean };
      };

      if (!res.ok || !data.ok) {
        updateDraft(slug, {
          saving: false,
          saved: false,
          error: data.error || 'Failed to save link',
        });
        return;
      }

      updateDraft(slug, {
        affiliate_url: data.tool?.affiliate_url ?? draft.affiliate_url,
        subid_param: data.tool?.subid_param ?? '',
        is_active: data.tool?.is_active ?? draft.is_active,
        saving: false,
        saved: true,
        error: null,
      });

      setTimeout(() => {
        updateDraft(slug, { saved: false });
      }, 2500);
    } catch {
      updateDraft(slug, {
        saving: false,
        saved: false,
        error: 'Network error while saving',
      });
    }
  }

  const liveCount = initialTools.filter((t) => {
    const current = drafts[t.slug]?.affiliate_url ?? t.affiliate_url;
    return !isPlaceholderUrl(current);
  }).length;

  return (
    <section className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xs">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 bg-slate-50 px-5 py-4">
        <div className="flex items-center gap-2.5">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-50 text-blue-700">
            <Link2 className="h-4 w-4" aria-hidden="true" />
          </span>
          <div>
            <h2 className="text-sm font-bold text-slate-900">
              Manage Affiliate Links (Updates All 15 Pages Instantly)
            </h2>
            <p className="text-xs text-slate-500">
              Paste your approved partner URL and click Save. Every <code>/go/[slug]</code> CTA
              reads directly from PostgreSQL.
            </p>
          </div>
        </div>
        <span className="inline-flex items-center rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-0.5 text-xs font-semibold text-emerald-700">
          {liveCount} / {initialTools.length} Live Links
        </span>
      </div>

      <div className="divide-y divide-slate-200">
        {initialTools.map((tool) => {
          const draft = drafts[tool.slug];
          const placeholder = isPlaceholderUrl(draft.affiliate_url);

          return (
            <div key={tool.slug} className="p-4 sm:p-5">
              <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
                <div className="min-w-[175px]">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-sm font-bold text-slate-900">{tool.name}</span>
                    {placeholder ? (
                      <span className="inline-flex rounded-full border border-amber-200 bg-amber-50 px-2 py-0.5 text-[10px] font-semibold text-amber-800">
                        Placeholder
                      </span>
                    ) : (
                      <span className="inline-flex rounded-full border border-emerald-200 bg-emerald-50 px-2 py-0.5 text-[10px] font-semibold text-emerald-700">
                        Live Link
                      </span>
                    )}
                  </div>
                  <p className="mt-0.5 text-xs text-slate-500">
                    <code>/go/{tool.slug}</code> · {tool.affiliate_network}
                  </p>
                </div>

                <div className="flex flex-1 flex-col gap-2 sm:flex-row sm:items-center">
                  <input
                    type="url"
                    aria-label={`${tool.name} affiliate URL`}
                    value={draft.affiliate_url}
                    onChange={(e) =>
                      updateDraft(tool.slug, {
                        affiliate_url: e.target.value,
                        error: null,
                        saved: false,
                      })
                    }
                    placeholder="https://your-approved-affiliate-link"
                    className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 font-mono text-xs text-slate-900 focus:border-blue-600 focus:outline-none"
                  />

                  <input
                    type="text"
                    aria-label={`${tool.name} subid query parameter`}
                    value={draft.subid_param}
                    onChange={(e) =>
                      updateDraft(tool.slug, {
                        subid_param: e.target.value,
                        error: null,
                        saved: false,
                      })
                    }
                    placeholder="subid param"
                    title="Query parameter used to pass clickId (leave blank to disable)"
                    className="w-full rounded-lg border border-slate-300 bg-white px-2.5 py-2 font-mono text-xs text-slate-700 focus:border-blue-600 focus:outline-none sm:w-36"
                  />

                  <label className="inline-flex shrink-0 cursor-pointer items-center gap-1.5 text-xs font-medium text-slate-700">
                    <input
                      type="checkbox"
                      checked={draft.is_active}
                      onChange={(e) =>
                        updateDraft(tool.slug, {
                          is_active: e.target.checked,
                          saved: false,
                        })
                      }
                      className="h-4 w-4 rounded border-slate-300 accent-blue-700"
                    />
                    Active
                  </label>

                  <div className="flex shrink-0 items-center gap-2">
                    <button
                      type="button"
                      disabled={draft.saving}
                      onClick={() => handleSave(tool.slug)}
                      className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-semibold text-white transition ${
                        draft.saved
                          ? 'bg-emerald-600 hover:bg-emerald-700'
                          : 'bg-blue-700 hover:bg-blue-800 disabled:opacity-60'
                      }`}
                    >
                      {draft.saved ? (
                        <>
                          <Check className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Saved</span>
                        </>
                      ) : (
                        <>
                          <Save className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>{draft.saving ? 'Saving...' : 'Save'}</span>
                        </>
                      )}
                    </button>

                    <a
                      href={`/go/${tool.slug}?from=/admin/clicks&pos=admin_test`}
                      target="_blank"
                      rel="noopener noreferrer"
                      title={`Test /go/${tool.slug} redirect`}
                      className="inline-flex items-center gap-1 rounded-lg border border-slate-300 bg-white px-2.5 py-2 text-xs font-semibold text-slate-700 transition hover:bg-slate-50"
                    >
                      <span>Test</span>
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </div>

              {draft.error ? (
                <p className="mt-2 text-xs font-medium text-red-600">{draft.error}</p>
              ) : null}
            </div>
          );
        })}
      </div>
    </section>
  );
}
