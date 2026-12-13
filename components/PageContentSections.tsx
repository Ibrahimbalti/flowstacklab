import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { FaqList, SplitCard } from '@/components/PageParts';
import { JsonLd } from '@/components/JsonLd';
import { PAGE_CONTENT, type PageContent } from '@/data/page-content';

/** Server-rendered long-form content for a route, so crawlers see all of it. */
export function PageContentSections({
  route,
  variant = 'article',
  fullWidth = false,
}: {
  route: string;
  /** `cards` lays the same text out as headed card blocks for wide pages. */
  variant?: 'article' | 'cards';
  /** Cards only: span the whole container, FAQs included. */
  fullWidth?: boolean;
}) {
  const content = PAGE_CONTENT[route];
  if (!content) return null;
  if (variant === 'cards') return <CardSections content={content} fullWidth={fullWidth} />;

  return (
    <div className="mt-14 max-w-3xl space-y-9">
      {content.sections.map((section) => (
        <section key={section.heading}>
          <h2 className="text-[24px] font-medium tracking-[-0.025em] text-[#201515]">
            {section.heading}
          </h2>
          {section.paragraphs?.map((paragraph) => (
            <p key={paragraph} className="mt-3 text-[16px] leading-[1.7] text-[#36302E]">
              {paragraph}
            </p>
          ))}
          {section.points ? (
            <ul className="mt-3 list-disc space-y-2 pl-5 text-[16px] leading-[1.7] text-[#36302E] marker:text-[#FF4F00]">
              {section.points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          ) : null}
        </section>
      ))}

      {content.faqs ? (
        <section className="border-t border-[#E4DFD9] pt-9">
          <FaqSchema faqs={content.faqs} />
          <h2 className="text-[24px] font-medium tracking-[-0.025em] text-[#201515]">
            Frequently Asked Questions
          </h2>
          <div className="mt-3 divide-y divide-[#E4DFD9]">
            {content.faqs.map((faq) => (
              <div key={faq.question} className="py-4">
                <h3 className="text-[16px] font-semibold text-[#201515]">{faq.question}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-[#36302E]">{faq.answer}</p>
              </div>
            ))}
          </div>
        </section>
      ) : null}
    </div>
  );
}

function FaqSchema({ faqs }: { faqs: NonNullable<PageContent['faqs']> }) {
  return (
    <JsonLd
      data={{
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: faqs.map((faq) => ({
          '@type': 'Question',
          name: faq.question,
          acceptedAnswer: { '@type': 'Answer', text: faq.answer },
        })),
      }}
    />
  );
}

const HEADING = 'text-[24px] font-semibold leading-[1.2] tracking-[-0.025em] text-[#201515] sm:text-[30px]';
const PARAGRAPH = 'text-[16px] leading-[1.7] text-[#36302E]';

function CardSections({ content, fullWidth }: { content: PageContent; fullWidth: boolean }) {
  return (
    <div className={fullWidth ? 'space-y-16 [&>section>div]:max-w-none' : 'mx-auto max-w-6xl space-y-16'}>
      {content.sections.map((section) =>
        section.points ? (
          <section key={section.heading}>
            <div className="mx-auto max-w-2xl text-center">
              <h2 className={HEADING}>{section.heading}</h2>
              {section.paragraphs?.map((paragraph) => (
                <p key={paragraph} className={`mt-3 ${PARAGRAPH}`}>
                  {paragraph}
                </p>
              ))}
            </div>
            <ul
              className={`mt-8 grid gap-4 sm:grid-cols-2 ${
                section.points.length % 3 === 0
                  ? 'lg:grid-cols-3'
                  : section.points.length === 4
                    ? 'lg:grid-cols-4'
                    : section.points.length === 5
                      ? 'lg:grid-cols-6 lg:[&>li]:col-span-2 lg:[&>li:nth-child(n+4)]:col-span-3'
                      : ''
              }`}
            >
              {section.points.map((point, i) => (
                <PointCard
                  key={point}
                  point={point}
                  number={i + 1}
                  href={section.pointLinks?.[i]}
                />
              ))}
            </ul>
          </section>
        ) : (
          <SplitCard
            key={section.heading}
            heading={section.heading}
            paragraphs={section.paragraphs}
          />
        )
      )}

      {content.faqs ? (
        <section>
          <FaqSchema faqs={content.faqs} />
          <h2 className={`text-center ${HEADING}`}>Frequently Asked Questions</h2>
          <FaqList faqs={content.faqs} />
        </section>
      ) : null}
    </div>
  );
}

const HUB_LABELS: Record<string, string> = {
  '/calculators': 'Open calculators',
  '/compare': 'See comparisons',
  '/best': 'Read guides',
  '/templates': 'View templates',
};

function linkLabel(href: string) {
  if (HUB_LABELS[href]) return HUB_LABELS[href];
  if (href.startsWith('/calculators')) return 'Open calculator';
  if (href.startsWith('/templates')) return 'View template';
  return 'Read guide';
}

/** A point written as "Title: detail" gets the title on its own line. */
function PointCard({ point, number, href }: { point: string; number: number; href?: string }) {
  const split = point.indexOf(': ');
  const title = split > 0 ? point.slice(0, split) : null;
  const rest = split > 0 ? point.slice(split + 2) : point;
  // "n8n" is a product name and stays lower case.
  const text = rest.startsWith('n8n') ? rest : rest.charAt(0).toUpperCase() + rest.slice(1);

  const body = (
    <>
      <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#FFE4D6] font-mono text-[14px] font-semibold text-[#B83900]">
        {number}
      </span>
      {title ? <h3 className="mt-4 text-[17px] font-semibold text-[#201515]">{title}</h3> : null}
      <p className={`text-[15px] leading-relaxed text-[#36302E] ${title ? 'mt-2' : 'mt-4'}`}>
        {text}
      </p>
    </>
  );
  const box = 'flex h-full flex-col items-start rounded-[16px] border border-[#E4DFD9] bg-white p-6';

  return (
    <li>
      {href ? (
        <Link href={href} className={`group ${box} transition-colors hover:border-[#FF4F00]`}>
          {body}
          <span className="mt-auto inline-flex items-center gap-1.5 pt-4 text-[13px] font-semibold text-[#FF4F00]">
            {linkLabel(href)}
            <ArrowRight
              className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </span>
        </Link>
      ) : (
        <div className={box}>{body}</div>
      )}
    </li>
  );
}
