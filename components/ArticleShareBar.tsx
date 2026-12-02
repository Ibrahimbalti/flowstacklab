'use client';

import { useState } from 'react';
import { Check, Link2 } from 'lucide-react';

interface ArticleShareBarProps {
  title: string;
  url: string;
}

export function ArticleShareBar({ title, url }: ArticleShareBarProps) {
  const [copied, setCopied] = useState(false);

  const encodedUrl = encodeURIComponent(url);
  const encodedTitle = encodeURIComponent(title);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  }

  return (
    <div className="mt-4 flex flex-wrap items-center gap-2">
      <span className="font-mono text-[11px] uppercase tracking-[0.06em] text-[#6F6663]">
        Share:
      </span>
      <a
        href={`https://twitter.com/intent/tweet?text=${encodedTitle}&url=${encodedUrl}`}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex h-7 items-center rounded-[4px] border border-[#E4DFD9] bg-white px-2.5 text-[12px] font-medium text-[#201515] transition-colors hover:border-[#201515]"
      >
        X
      </a>
      <a
        href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex h-7 items-center rounded-[4px] border border-[#E4DFD9] bg-white px-2.5 text-[12px] font-medium text-[#201515] transition-colors hover:border-[#201515]"
      >
        LinkedIn
      </a>
      <a
        href={`https://www.reddit.com/submit?url=${encodedUrl}&title=${encodedTitle}`}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex h-7 items-center rounded-[4px] border border-[#E4DFD9] bg-white px-2.5 text-[12px] font-medium text-[#201515] transition-colors hover:border-[#201515]"
      >
        Reddit
      </a>
      <button
        type="button"
        onClick={handleCopy}
        className="inline-flex h-7 items-center gap-1 rounded-[4px] border border-[#E4DFD9] bg-white px-2.5 text-[12px] font-medium text-[#201515] transition-colors hover:border-[#201515]"
      >
        {copied ? (
          <>
            <Check className="h-3 w-3 text-[#FF4F00]" aria-hidden="true" />
            <span>Copied</span>
          </>
        ) : (
          <>
            <Link2 className="h-3 w-3" aria-hidden="true" />
            <span>Copy link</span>
          </>
        )}
      </button>
    </div>
  );
}
