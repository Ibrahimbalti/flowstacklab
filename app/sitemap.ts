import type { MetadataRoute } from 'next';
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
  const lastModified = new Date();

  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: `${baseUrl}/`,
      lastModified,
      changeFrequency: 'weekly',
      priority: 1,
    },
    {
      url: `${baseUrl}/affiliate-disclosure`,
      lastModified,
      changeFrequency: 'monthly',
      priority: 0.4,
    },
    {
      url: `${baseUrl}/privacy-policy`,
      lastModified,
      changeFrequency: 'monthly',
      priority: 0.4,
    },
  ];

  const calculatorRoutes: MetadataRoute.Sitemap = CALCULATOR_SLUGS.map((slug) => ({
    url: `${baseUrl}/calculators/${slug}`,
    lastModified,
    changeFrequency: 'weekly',
    priority: 0.95,
  }));

  const comparisonRoutes: MetadataRoute.Sitemap = comparisons.map((entry) => ({
    url: `${baseUrl}/compare/${entry.slug}`,
    lastModified,
    changeFrequency: 'weekly',
    priority: 0.9,
  }));

  const guideRoutes: MetadataRoute.Sitemap = guides.map((guide) => ({
    url: `${baseUrl}/best/${guide.slug}`,
    lastModified,
    changeFrequency: 'weekly',
    priority: 0.85,
  }));

  const templateRoutes: MetadataRoute.Sitemap = templates.map((template) => ({
    url: `${baseUrl}/templates/${template.slug}`,
    lastModified,
    changeFrequency: 'weekly',
    priority: 0.85,
  }));

  return [
    ...staticRoutes,
    ...calculatorRoutes,
    ...comparisonRoutes,
    ...guideRoutes,
    ...templateRoutes,
  ];
}
