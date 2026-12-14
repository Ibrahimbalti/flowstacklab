import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, Calendar, Clock } from 'lucide-react';
import { pageMetadata } from '@/lib/metadata';
import { PageHero, HeroAnswer } from '@/components/PageParts';
import { JsonLd } from '@/components/JsonLd';
import { BLOG_CATEGORIES, posts } from '@/data/blog';
import { getSiteUrl, SITE_NAME } from '@/lib/site';

export const metadata: Metadata = pageMetadata('/blog', {
  title: 'Blog — Automation cost, AI voice and cold email in practice',
  description:
    'Honest write-ups on n8n, Make.com, AI voice agents, cold email deliverability and self-hosted automation stacks. No fluff, no SEO filler.',
});

function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}

export default function BlogIndexPage() {
  const siteUrl = getSiteUrl();
  const sorted = [...posts].sort((a, b) => (a.publishedAt < b.publishedAt ? 1 : -1));
  const featured = sorted[0];
  const rest = sorted.slice(1);

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Blog',
    name: `${SITE_NAME} Blog`,
    url: `${siteUrl}/blog`,
    description:
      'Articles on automation cost, AI voice agents, cold email deliverability and self-hosted n8n.',
    publisher: {
      '@type': 'Organization',
      name: SITE_NAME,
      url: siteUrl,
    },
    blogPost: sorted.map((p) => ({
      '@type': 'BlogPosting',
      headline: p.title,
      url: `${siteUrl}/blog/${p.slug}`,
      datePublished: p.publishedAt,
      dateModified: p.updatedAt,
      description: p.description,
      keywords: p.tags.join(', '),
    })),
  };

  return (
    <article>
      <PageHero
        crumbs={[{ label: 'Blog', href: '/blog' }]}
        pill="Blog"
        title={<>Automation cost, voice AI and cold email, in practice</>}
        current="/blog"
        links={[]}
      >
        <HeroAnswer>
          {posts.length} articles on n8n, Make.com, AI voice agents and cold email. Written for people
          shipping real workflows, not for SEO filler.
        </HeroAnswer>
      </PageHero>

      <section className="container-xl py-12 lg:py-16">
        <nav aria-label="Topics" className="mx-auto mb-10 flex max-w-5xl flex-wrap justify-center gap-2">
          <span className="rounded-full border border-[#201515] bg-[#201515] px-4 py-2 text-[13px] font-medium text-white">
            All ({posts.length})
          </span>
          {BLOG_CATEGORIES.map((category) => {
            const count = posts.filter((p) => p.category === category).length;
            return (
              <span
                key={category}
                className="rounded-full border border-[#E4DFD9] bg-white px-4 py-2 text-[13px] font-medium text-[#201515]"
              >
                {category} ({count})
              </span>
            );
          })}
        </nav>

        <Link
          href={`/blog/${featured.slug}`}
          className="group mx-auto block max-w-5xl rounded-[20px] border border-[#E4DFD9] bg-white p-6 transition-colors hover:border-[#201515] sm:p-10"
        >
          <p className="font-mono text-[12px] uppercase tracking-[0.14em] text-[#B83900]">
            Latest · {featured.category}
          </p>
          <h2 className="mt-3 text-[28px] font-semibold leading-tight tracking-[-0.025em] text-[#201515] sm:text-[36px]">
            {featured.title}
          </h2>
          <p className="mt-4 max-w-3xl text-[16px] leading-relaxed text-[#36302E]">
            {featured.summary}
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-5 text-[13px] text-[#6F6663]">
            <span className="inline-flex items-center gap-1.5">
              <Calendar className="h-4 w-4" aria-hidden="true" />
              {formatDate(featured.publishedAt)}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Clock className="h-4 w-4" aria-hidden="true" />
              {featured.readingMinutes} min read
            </span>
            <span className="inline-flex items-center gap-1.5 font-medium text-[#B83900] group-hover:underline">
              Read the article
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </span>
          </div>
        </Link>

        <ul className="mx-auto mt-10 grid max-w-6xl gap-5 md:grid-cols-2 lg:grid-cols-3">
          {rest.map((post) => (
            <li
              key={post.slug}
              className="flex flex-col rounded-[16px] border border-[#E4DFD9] bg-white p-6 transition-colors hover:border-[#201515]"
            >
              <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#B83900]">
                {post.category}
              </p>
              <h3 className="mt-3 text-[18px] font-semibold leading-snug text-[#201515]">
                <Link href={`/blog/${post.slug}`} className="hover:underline">
                  {post.title}
                </Link>
              </h3>
              <p className="mt-3 flex-1 text-[14px] leading-relaxed text-[#36302E]">
                {post.description}
              </p>
              <div className="mt-5 flex flex-wrap items-center gap-4 border-t border-[#E4DFD9] pt-4 text-[12px] text-[#6F6663]">
                <span className="inline-flex items-center gap-1.5">
                  <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                  {formatDate(post.publishedAt)}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                  {post.readingMinutes} min
                </span>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <JsonLd data={jsonLd} />
    </article>
  );
}
