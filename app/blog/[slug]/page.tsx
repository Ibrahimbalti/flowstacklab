import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowRight, Calendar, Clock, Tag } from 'lucide-react';
import { pageMetadata } from '@/lib/metadata';
import { PageHero, HeroAnswer, FaqList } from '@/components/PageParts';
import { JsonLd } from '@/components/JsonLd';
import { getPost, getRelatedPosts, posts } from '@/data/blog';
import { getSiteUrl, SITE_AUTHOR, SITE_NAME } from '@/lib/site';

interface Params {
  slug: string;
}

export function generateStaticParams(): Params[] {
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return { title: 'Not found' };
  return pageMetadata(`/blog/${post.slug}`, {
    title: post.seoTitle,
    description: post.description,
  });
}

function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}

export default async function BlogPostPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  const siteUrl = getSiteUrl();
  const related = getRelatedPosts(slug, 3);

  const articleJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    description: post.description,
    datePublished: post.publishedAt,
    dateModified: post.updatedAt,
    author: {
      '@type': 'Person',
      name: SITE_AUTHOR.name,
      url: siteUrl,
    },
    publisher: {
      '@type': 'Organization',
      name: SITE_NAME,
      url: siteUrl,
    },
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': `${siteUrl}/blog/${post.slug}`,
    },
    url: `${siteUrl}/blog/${post.slug}`,
    keywords: post.tags.join(', '),
    articleSection: post.category,
  };

  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: post.faqs.map((f) => ({
      '@type': 'Question',
      name: f.question,
      acceptedAnswer: { '@type': 'Answer', text: f.answer },
    })),
  };

  return (
    <article>
      <PageHero
        crumbs={[
          { label: 'Blog', href: '/blog' },
          { label: post.title, href: `/blog/${post.slug}` },
        ]}
        pill={post.category}
        title={post.title}
        current={`/blog/${post.slug}`}
        links={[]}
      >
        <HeroAnswer>{post.summary}</HeroAnswer>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-5 text-[13px] text-[#6F6663]">
          <span className="inline-flex items-center gap-1.5">
            <Calendar className="h-4 w-4" aria-hidden="true" />
            Published {formatDate(post.publishedAt)}
          </span>
          {post.updatedAt !== post.publishedAt ? (
            <span className="inline-flex items-center gap-1.5">
              Updated {formatDate(post.updatedAt)}
            </span>
          ) : null}
          <span className="inline-flex items-center gap-1.5">
            <Clock className="h-4 w-4" aria-hidden="true" />
            {post.readingMinutes} min read
          </span>
          <span className="inline-flex items-center gap-1.5">
            By {SITE_AUTHOR.name}
          </span>
        </div>
      </PageHero>

      <div className="container-xl py-12 lg:py-16">
        <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-12">
          <aside className="lg:col-span-4">
            <nav
              aria-label="In this article"
              className="rounded-[16px] border border-[#E4DFD9] bg-[#F7F5F2] p-5 lg:sticky lg:top-24"
            >
              <p className="text-[12px] font-semibold uppercase tracking-[0.08em] text-[#B83900]">
                In this article
              </p>
              <ol className="mt-3 space-y-2 text-[14px]">
                {post.sections.map((section, i) => (
                  <li key={section.id}>
                    <a href={`#${section.id}`} className="text-[#36302E] hover:text-[#B83900]">
                      {i + 1}. {section.heading}
                    </a>
                  </li>
                ))}
                <li>
                  <a href="#faqs" className="text-[#36302E] hover:text-[#B83900]">
                    FAQs
                  </a>
                </li>
              </ol>

              {post.tags.length ? (
                <div className="mt-6 border-t border-[#E4DFD9] pt-4">
                  <p className="text-[12px] font-semibold uppercase tracking-[0.08em] text-[#B83900]">
                    Tags
                  </p>
                  <ul className="mt-3 flex flex-wrap gap-2">
                    {post.tags.map((tag) => (
                      <li
                        key={tag}
                        className="inline-flex items-center gap-1 rounded-full bg-white px-2.5 py-1 text-[11px] text-[#36302E]"
                      >
                        <Tag className="h-3 w-3" aria-hidden="true" />
                        {tag}
                      </li>
                    ))}
                  </ul>
                </div>
              ) : null}
            </nav>
          </aside>

          <div className="space-y-6 lg:col-span-8">
            {post.sections.map((section, i) => (
              <section
                key={section.id}
                id={section.id}
                className="scroll-mt-24 rounded-[16px] border border-[#E4DFD9] bg-white p-6 sm:p-8"
              >
                <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#6F6663]">
                  Section {i + 1}
                </p>
                <h2 className="mt-2 text-[22px] font-semibold leading-tight tracking-[-0.02em] text-[#201515] sm:text-[26px]">
                  {section.heading}
                </h2>

                {section.paragraphs?.map((paragraph, idx) => (
                  <p key={idx} className="mt-4 text-[16px] leading-[1.75] text-[#36302E]">
                    {paragraph}
                  </p>
                ))}

                {section.bullets?.length ? (
                  <ul className="mt-5 space-y-2.5">
                    {section.bullets.map((bullet, idx) => (
                      <li key={idx} className="flex gap-3 text-[15px] leading-relaxed text-[#36302E]">
                        <span
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#B83900]"
                          aria-hidden="true"
                        />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                ) : null}

                {section.numbered?.length ? (
                  <ol className="mt-5 space-y-3">
                    {section.numbered.map((item, idx) => (
                      <li
                        key={idx}
                        className="flex gap-3 text-[15px] leading-relaxed text-[#36302E]"
                      >
                        <span className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#201515] text-[12px] font-semibold text-white">
                          {idx + 1}
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ol>
                ) : null}

                {section.callout ? (
                  <aside className="mt-6 rounded-[12px] border-l-4 border-[#FF4F00] bg-[#FFF3ED] p-5">
                    <p className="text-[13px] font-semibold uppercase tracking-[0.08em] text-[#B83900]">
                      {section.callout.title}
                    </p>
                    <p className="mt-2 text-[15px] leading-relaxed text-[#36302E]">
                      {section.callout.body}
                    </p>
                  </aside>
                ) : null}

                {section.quote ? (
                  <blockquote className="mt-6 border-l-4 border-[#201515] pl-5 text-[16px] italic leading-relaxed text-[#36302E]">
                    <p>&ldquo;{section.quote.text}&rdquo;</p>
                    {section.quote.cite ? (
                      <cite className="mt-2 block text-[13px] not-italic text-[#6F6663]">
                        — {section.quote.cite}
                      </cite>
                    ) : null}
                  </blockquote>
                ) : null}
              </section>
            ))}

            <section
              id="faqs"
              className="scroll-mt-24 rounded-[16px] border border-[#E4DFD9] bg-white p-6 sm:p-8"
            >
              <h2 className="text-[22px] font-semibold leading-tight tracking-[-0.02em] text-[#201515] sm:text-[26px]">
                Frequently asked questions
              </h2>
              <div className="mt-4">
                <FaqList faqs={post.faqs} />
              </div>
            </section>

            {post.related.length ? (
              <section className="rounded-[16px] bg-[#201515] p-6 text-white sm:p-8">
                <h2 className="text-[20px] font-semibold tracking-[-0.02em]">Keep reading</h2>
                <p className="mt-2 text-[14px] text-white/75">
                  Pages that go deeper on the points in this article.
                </p>
                <ul className="mt-5 space-y-3">
                  {post.related.map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        className="group inline-flex items-center gap-2 text-[15px] font-medium text-white hover:text-[#FFB08A]"
                      >
                        {link.label}
                        <ArrowRight
                          className="h-4 w-4 transition-transform group-hover:translate-x-1"
                          aria-hidden="true"
                        />
                      </Link>
                    </li>
                  ))}
                </ul>
              </section>
            ) : null}
          </div>
        </div>
      </div>

      {related.length ? (
        <section className="border-t border-[#E4DFD9] bg-[#F7F5F2] py-12 lg:py-16">
          <div className="container-xl">
            <div className="mx-auto max-w-6xl">
              <h2 className="text-center text-[24px] font-semibold tracking-[-0.025em] text-[#201515] sm:text-[28px]">
                More from the blog
              </h2>
              <ul className="mt-8 grid gap-5 md:grid-cols-3">
                {related.map((p) => (
                  <li
                    key={p.slug}
                    className="rounded-[16px] border border-[#E4DFD9] bg-white p-5 transition-colors hover:border-[#201515]"
                  >
                    <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#B83900]">
                      {p.category}
                    </p>
                    <h3 className="mt-2 text-[16px] font-semibold leading-snug text-[#201515]">
                      <Link href={`/blog/${p.slug}`} className="hover:underline">
                        {p.title}
                      </Link>
                    </h3>
                    <p className="mt-2 line-clamp-3 text-[13px] leading-relaxed text-[#36302E]">
                      {p.description}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      ) : null}

      <JsonLd data={articleJsonLd} />
      <JsonLd data={faqJsonLd} />
    </article>
  );
}
