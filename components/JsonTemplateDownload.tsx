'use client';

import { useState } from 'react';
import { Check, Copy, Download, FileJson } from 'lucide-react';

interface JsonTemplateDownloadProps {
  fileName: string;
  platform: 'n8n' | 'Make.com';
  jsonPayload: Record<string, unknown>;
}

export function JsonTemplateDownload({
  fileName,
  platform,
  jsonPayload,
}: JsonTemplateDownloadProps) {
  const [copied, setCopied] = useState(false);
  const [expanded, setExpanded] = useState(false);

  const formattedJson = JSON.stringify(jsonPayload, null, 2);

  function handleDownload() {
    const blob = new Blob([formattedJson], { type: 'application/json;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = fileName;
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  }

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(formattedJson);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  }

  return (
    <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs">
      <div className="flex flex-col gap-4 border-b border-slate-200 bg-slate-50 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-2.5">
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-50 text-blue-700">
            <FileJson className="h-5 w-5" aria-hidden="true" />
          </span>
          <div>
            <p className="text-sm font-bold text-slate-900">{fileName}</p>
            <p className="text-xs text-slate-500">
              Ready to import into {platform} · Clean JSON blueprint
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-slate-800 transition hover:bg-slate-50"
          >
            {copied ? (
              <>
                <Check className="h-4 w-4 text-emerald-600" aria-hidden="true" />
                <span>Copied JSON</span>
              </>
            ) : (
              <>
                <Copy className="h-4 w-4" aria-hidden="true" />
                <span>Copy JSON</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={handleDownload}
            className="inline-flex items-center gap-1.5 rounded-lg bg-blue-700 px-4 py-2 text-xs font-semibold text-white shadow-xs transition hover:bg-blue-800"
          >
            <Download className="h-4 w-4" aria-hidden="true" />
            <span>Download JSON</span>
          </button>
        </div>
      </div>

      <div className="relative bg-slate-950">
        <pre
          className={`overflow-x-auto p-5 text-xs leading-relaxed text-slate-100 ${
            expanded ? 'max-h-[700px]' : 'max-h-72'
          }`}
        >
          <code>{formattedJson}</code>
        </pre>

        <div className="flex justify-center border-t border-slate-800 bg-slate-900/90 py-2">
          <button
            type="button"
            onClick={() => setExpanded((prev) => !prev)}
            className="text-xs font-semibold text-blue-300 hover:text-blue-200"
          >
            {expanded ? 'Collapse JSON Preview' : 'Expand Full JSON Blueprint'}
          </button>
        </div>
      </div>
    </div>
  );
}
