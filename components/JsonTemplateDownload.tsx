'use client';

import { useState } from 'react';
import { Check, Copy, Download } from 'lucide-react';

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
    <div className="overflow-hidden rounded-lg border border-neutral-200 bg-white">
      <div className="flex flex-col gap-3 border-b border-neutral-200 bg-[#FAF9F6] px-5 py-3.5 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="font-mono text-xs font-semibold text-neutral-950">{fileName}</p>
          <p className="mt-0.5 font-mono text-[11px] text-neutral-500">
            Import-ready {platform} JSON blueprint
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center gap-1.5 rounded-md border border-neutral-300 bg-white px-3 py-1.5 text-xs font-medium text-neutral-800 transition-colors hover:border-neutral-900"
          >
            {copied ? (
              <>
                <Check className="h-3.5 w-3.5 text-emerald-700" aria-hidden="true" />
                <span>Copied</span>
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Copy JSON</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={handleDownload}
            className="inline-flex items-center gap-1.5 rounded-md bg-blue-700 px-3.5 py-1.5 text-xs font-medium text-white transition-colors hover:bg-blue-800"
          >
            <Download className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Download JSON</span>
          </button>
        </div>
      </div>

      <div className="bg-neutral-950">
        <pre
          className={`overflow-x-auto p-5 font-mono text-xs leading-relaxed text-neutral-200 ${
            expanded ? 'max-h-[700px]' : 'max-h-72'
          }`}
        >
          <code>{formattedJson}</code>
        </pre>

        <div className="flex justify-center border-t border-neutral-800 bg-neutral-900 py-2">
          <button
            type="button"
            onClick={() => setExpanded((prev) => !prev)}
            className="font-mono text-[11px] font-medium text-neutral-300 transition-colors hover:text-white"
          >
            {expanded ? 'Collapse preview' : 'Expand full JSON blueprint'}
          </button>
        </div>
      </div>
    </div>
  );
}
