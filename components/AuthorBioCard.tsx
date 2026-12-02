import Link from 'next/link';
import { SITE_AUTHOR, SITE_NAME } from '@/lib/site';

interface AuthorBioCardProps {
  mentionedTools?: { name: string; slug: string }[];
}

export function AuthorBioCard({ mentionedTools = [] }: AuthorBioCardProps) {
  return (
    <section
      aria-label="About the author"
      className="mt-14 rounded-[4px] border border-[#E4DFD9] bg-white p-6"
    >
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start">
        <div
          aria-hidden="true"
          className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#201515] font-mono text-[15px] font-semibold text-[#FFFDF9]"
        >
          MI
        </div>

        <div className="flex-1">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.08em] text-[#6F6663]">
                Written &amp; Benchmarked By
              </p>
              <h2 className="mt-0.5 text-[17px] font-semibold text-[#201515]">
                <Link href="/about" className="hover:text-[#FF4F00]">
                  {SITE_AUTHOR.name}
                </Link>
              </h2>
            </div>
            <Link
              href="/about"
              className="font-mono text-[11px] font-medium text-[#FF4F00] hover:text-[#E04500]"
            >
              Methodology &amp; bio &rarr;
            </Link>
          </div>

          <p className="mt-1 font-mono text-[11px] text-[#6F6663]">{SITE_AUTHOR.role}</p>
          <p className="mt-2.5 text-[14px] leading-relaxed text-[#36302E]">
            {SITE_AUTHOR.bio} All pricing models and Docker/JSON blueprints on {SITE_NAME} are
            audited against live vendor tiers with zero sponsored placements.
          </p>

          {mentionedTools.length > 0 ? (
            <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-[#E4DFD9] pt-4">
              <span className="font-mono text-[11px] uppercase tracking-[0.06em] text-[#6F6663]">
                Mentioned tools:
              </span>
              {mentionedTools.map((tool) => (
                <a
                  key={tool.slug}
                  href={`/go/${encodeURIComponent(tool.slug)}?from=author_bio&pos=mentioned_tag`}
                  target="_blank"
                  rel="sponsored nofollow noopener noreferrer"
                  className="rounded-full border border-[#E4DFD9] bg-[#F7F5F2] px-2.5 py-0.5 text-[12px] font-medium text-[#201515] transition-colors hover:border-[#201515] hover:text-[#FF4F00]"
                >
                  {tool.name}
                </a>
              ))}
            </div>
          ) : null}
        </div>
      </div>
    </section>
  );
}
