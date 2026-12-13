import { JsonLd } from '@/components/JsonLd';
import { PAGE_CONTENT } from '@/data/page-content';

/** Server-rendered long-form content for a route, so crawlers see all of it. */
export function PageContentSections({ route }: { route: string }) {
  const content = PAGE_CONTENT[route];
  if (!content) return null;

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
          <JsonLd
            data={{
              '@context': 'https://schema.org',
              '@type': 'FAQPage',
              mainEntity: content.faqs.map((faq) => ({
                '@type': 'Question',
                name: faq.question,
                acceptedAnswer: { '@type': 'Answer', text: faq.answer },
              })),
            }}
          />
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
