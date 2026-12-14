import type { ReactNode } from 'react';
import { PageHero } from '@/components/PageParts';

const LEGAL_LINKS = [
  { href: '/affiliate-disclosure', label: 'Affiliate disclosure' },
  { href: '/privacy-policy', label: 'Privacy policy' },
  { href: '/terms', label: 'Terms of use' },
];

export interface LegalSection {
  id: string;
  title: string;
  body: ReactNode;
}

/** Shared layout for policy pages: summary cards, contents list, numbered sections. */
export function LegalPage({
  path,
  title,
  updated,
  intro,
  summary,
  sections,
}: {
  path: string;
  title: string;
  updated: string;
  intro: ReactNode;
  summary: { title: string; text: string }[];
  sections: LegalSection[];
}) {
  return (
    <article>
      <PageHero
        crumbs={[{ label: title, href: path }]}
        pill={`Last updated: ${updated}`}
        title={title}
        current={path}
        links={LEGAL_LINKS}
        linksLabel="Policies"
        disclosure={false}
      >
        <p className="mt-4 text-[18px] leading-[28px] text-[#36302E]">{intro}</p>
      </PageHero>

      <div className="container-xl py-12 lg:py-16">
        <div className="mx-auto max-w-6xl">
          <h2 className="sr-only">In short</h2>
          <ul className="grid gap-4 md:grid-cols-3">
            {summary.map((item) => (
              <li key={item.title} className="rounded-[16px] bg-[#201515] p-6">
                <p className="text-[17px] font-semibold text-white">{item.title}</p>
                <p className="mt-2 text-[14px] leading-relaxed text-white/75">{item.text}</p>
              </li>
            ))}
          </ul>

          <div className="mt-10 grid gap-8 lg:grid-cols-12">
            <nav aria-label="On this page" className="lg:col-span-4">
              <div className="rounded-[16px] border border-[#E4DFD9] bg-[#F7F5F2] p-5 lg:sticky lg:top-24">
                <p className="text-[12px] font-semibold uppercase tracking-[0.08em] text-[#B83900]">
                  On this page
                </p>
                <ol className="mt-3 space-y-2 text-[14px]">
                  {sections.map((section, i) => (
                    <li key={section.id}>
                      <a href={`#${section.id}`} className="text-[#36302E] hover:text-[#B83900]">
                        {i + 1}. {section.title}
                      </a>
                    </li>
                  ))}
                </ol>
              </div>
            </nav>

            <div className="space-y-4 lg:col-span-8">
              {sections.map((section, i) => (
                <section
                  key={section.id}
                  id={section.id}
                  className="scroll-mt-24 rounded-[16px] border border-[#E4DFD9] bg-white p-6 sm:p-8"
                >
                  <div className="flex items-center gap-3">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#FFE4D6] font-mono text-[14px] font-semibold text-[#B83900]">
                      {i + 1}
                    </span>
                    <h2 className="text-[20px] font-semibold tracking-[-0.02em] text-[#201515]">
                      {section.title}
                    </h2>
                  </div>
                  <div className="mt-4 space-y-3 text-[15px] leading-[1.7] text-[#36302E] [&_a]:font-medium [&_a]:text-[#B83900] [&_a]:underline [&_a]:underline-offset-4 [&_code]:rounded [&_code]:bg-[#F7F5F2] [&_code]:px-1.5 [&_code]:py-0.5 [&_code]:text-[13px] [&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:pl-5 [&_ul]:marker:text-[#B83900]">
                    {section.body}
                  </div>
                </section>
              ))}
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}
