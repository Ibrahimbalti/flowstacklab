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
    <div className="overflow-hidden rounded-[4px] border border-[#E4DFD9] bg-white">
      <div className="flex flex-col gap-3 border-b border-[#E4DFD9] bg-[#F7F5F2] px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="font-mono text-[13px] font-semibold text-[#201515]">{fileName}</p>
          <p className="mt-0.5 font-mono text-[11px] text-[#6F6663]">
            Import-ready {platform} JSON blueprint
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex h-9 items-center gap-1.5 rounded-[4px] border border-[#201515] bg-transparent px-3.5 text-[13px] font-medium text-[#201515] transition-colors hover:bg-[#FFFDF9]"
          >
            {copied ? (
              <>
                <Check className="h-3.5 w-3.5 text-[#FF4F00]" aria-hidden="true" />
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
            className="inline-flex h-9 items-center gap-1.5 rounded-[4px] bg-[#FF4F00] px-4 text-[13px] font-medium text-white transition-colors hover:bg-[#E04500]"
          >
            <Download className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Download JSON</span>
          </button>
        </div>
      </div>

      <div className="bg-[#201515]">
        <pre
          className={`overflow-x-auto p-5 font-mono text-[12px] leading-relaxed text-[#F7F5F2] ${
            expanded ? 'max-h-[700px]' : 'max-h-72'
          }`}
        >
          <code>{formattedJson}</code>
        </pre>

        <div className="flex justify-center border-t border-[#36302E] bg-[#181010] py-2.5">
          <button
            type="button"
            onClick={() => setExpanded((prev) => !prev)}
            className="font-mono text-[11px] font-medium text-[#FFD6BF] transition-colors hover:text-white"
          >
            {expanded ? 'Collapse preview' : 'Expand full JSON blueprint'}
          </button>
        </div>
      </div>
    </div>
  );
}
