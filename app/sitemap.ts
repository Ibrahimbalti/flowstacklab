import type { MetadataRoute } from 'next';
import { getPageLastModified } from '@/lib/last-modified';
import { posts } from '@/data/blog';
import { comparisons } from '@/data/comparisons';
import { guides } from '@/data/guides';
import { templates } from '@/data/templates';
import { getSiteUrl } from '@/lib/site';

const CALCULATOR_SLUGS = [
  'n8n-vs-make-pricing',
  'ai-voice-agent-cost',
  'cold-email-stack-cost',
];

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = getSiteUrl();
  const ogImageUrl = `${baseUrl}/opengraph-image`;

  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: `${baseUrl}/`,
      lastModified: new Date(getPageLastModified('/')),
      changeFrequency: 'weekly',
      priority: 1,
      images: [
        ogImageUrl,
        `${baseUrl}/images/hero-automation-stack.jpg`,
        `${baseUrl}/images/guide-vps-hosting.jpg`,
        `${baseUrl}/images/voice-ai-stack.jpg`,
        `${baseUrl}/images/cold-email-stack.jpg`,
      ],
    },
    {
      url: `${baseUrl}/compare`,
      lastModified: new Date(getPageLastModified('/compare')),
      changeFrequency: 'weekly',
      priority: 0.92,
      images: [ogImageUrl],
    },
    {
      url: `${baseUrl}/best`,
      lastModified: new Date(getPageLastModified('/best')),
      changeFrequency: 'weekly',
      priority: 0.9,
      images: [ogImageUrl],
    },
    {
      url: `${baseUrl}/calculators`,
      lastModified: new Date(getPageLastModified('/calculators')),
      changeFrequency: 'weekly',
      priority: 0.92,
      images: [ogImageUrl],
    },
    {
      url: `${baseUrl}/templates`,
      lastModified: new Date(getPageLastModified('/templates')),
      changeFrequency: 'weekly',
      priority: 0.85,
      images: [ogImageUrl],
    },
    {
      url: `${baseUrl}/blog`,
      lastModified: new Date(getPageLastModified('/blog')),
      changeFrequency: 'weekly',
      priority: 0.88,
      images: [ogImageUrl],
    },
    {
      url: `${baseUrl}/about`,
      lastModified: new Date(getPageLastModified('/about')),
      changeFrequency: 'monthly',
      priority: 0.6,
      images: [ogImageUrl],
    },
    {
      url: `${baseUrl}/affiliate-disclosure`,
      lastModified: new Date(getPageLastModified('/affiliate-disclosure')),
      changeFrequency: 'monthly',
      priority: 0.4,
    },
    {
      url: `${baseUrl}/privacy-policy`,
      lastModified: new Date(getPageLastModified('/privacy-policy')),
      changeFrequency: 'monthly',
      priority: 0.4,
    },
    {
      url: `${baseUrl}/terms`,
      lastModified: new Date(getPageLastModified('/terms')),
      changeFrequency: 'monthly',
      priority: 0.4,
    },
    {
      url: `${baseUrl}/contact`,
      lastModified: new Date(getPageLastModified('/contact')),
      changeFrequency: 'monthly',
      priority: 0.4,
    },
  ];

  const calculatorRoutes: MetadataRoute.Sitemap = CALCULATOR_SLUGS.map((slug) => {
    const path = `/calculators/${slug}`;
    return {
      url: `${baseUrl}${path}`,
      lastModified: new Date(getPageLastModified(path)),
      changeFrequency: 'weekly',
      priority: 0.95,
      images: [ogImageUrl],
    };
  });

  const comparisonRoutes: MetadataRoute.Sitemap = comparisons.map((entry) => {
    const path = `/compare/${entry.slug}`;
    return {
      url: `${baseUrl}${path}`,
      lastModified: new Date(getPageLastModified(path)),
      changeFrequency: 'weekly',
      priority: 0.9,
      images: [ogImageUrl],
    };
  });

  const guideRoutes: MetadataRoute.Sitemap = guides.map((guide) => {
    const path = `/best/${guide.slug}`;
    return {
      url: `${baseUrl}${path}`,
      lastModified: new Date(getPageLastModified(path)),
      changeFrequency: 'weekly',
      priority: 0.85,
      images: [ogImageUrl],
    };
  });

  const templateRoutes: MetadataRoute.Sitemap = templates.map((template) => {
    const path = `/templates/${template.slug}`;
    return {
      url: `${baseUrl}${path}`,
      lastModified: new Date(getPageLastModified(path)),
      changeFrequency: 'weekly',
      priority: 0.85,
      images: [ogImageUrl],
    };
  });

  const blogRoutes: MetadataRoute.Sitemap = posts.map((post) => {
    const path = `/blog/${post.slug}`;
    return {
      url: `${baseUrl}${path}`,
      lastModified: new Date(post.updatedAt),
      changeFrequency: 'monthly',
      priority: 0.8,
      images: [ogImageUrl],
    };
  });

  return [
    ...staticRoutes,
    ...calculatorRoutes,
    ...comparisonRoutes,
    ...guideRoutes,
    ...templateRoutes,
    ...blogRoutes,
  ];
}
