import type { MetadataRoute } from 'next';
import { getRouteLastModified } from '@/data/clusters';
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
      lastModified: new Date(getRouteLastModified('/')),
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
      lastModified: new Date(getRouteLastModified('/compare')),
      changeFrequency: 'weekly',
      priority: 0.92,
      images: [ogImageUrl],
    },
    {
      url: `${baseUrl}/best`,
      lastModified: new Date(getRouteLastModified('/best')),
      changeFrequency: 'weekly',
      priority: 0.9,
      images: [ogImageUrl],
    },
    {
      url: `${baseUrl}/calculators`,
      lastModified: new Date(getRouteLastModified('/calculators')),
      changeFrequency: 'weekly',
      priority: 0.92,
      images: [ogImageUrl],
    },
    {
      url: `${baseUrl}/templates`,
      lastModified: new Date(getRouteLastModified('/templates')),
      changeFrequency: 'weekly',
      priority: 0.85,
      images: [ogImageUrl],
    },
    {
      url: `${baseUrl}/about`,
      lastModified: new Date(getRouteLastModified('/about')),
      changeFrequency: 'monthly',
      priority: 0.6,
      images: [ogImageUrl],
    },
    {
      url: `${baseUrl}/affiliate-disclosure`,
      lastModified: new Date(getRouteLastModified('/affiliate-disclosure')),
      changeFrequency: 'monthly',
      priority: 0.4,
    },
    {
      url: `${baseUrl}/privacy-policy`,
      lastModified: new Date(getRouteLastModified('/privacy-policy')),
      changeFrequency: 'monthly',
      priority: 0.4,
    },
  ];

  const calculatorRoutes: MetadataRoute.Sitemap = CALCULATOR_SLUGS.map((slug) => {
    const path = `/calculators/${slug}`;
    return {
      url: `${baseUrl}${path}`,
      lastModified: new Date(getRouteLastModified(path)),
      changeFrequency: 'weekly',
      priority: 0.95,
      images: [ogImageUrl],
    };
  });

  const comparisonRoutes: MetadataRoute.Sitemap = comparisons.map((entry) => {
    const path = `/compare/${entry.slug}`;
    return {
      url: `${baseUrl}${path}`,
      lastModified: new Date(getRouteLastModified(path)),
      changeFrequency: 'weekly',
      priority: 0.9,
      images: [ogImageUrl],
    };
  });

  const guideRoutes: MetadataRoute.Sitemap = guides.map((guide) => {
    const path = `/best/${guide.slug}`;
    return {
      url: `${baseUrl}${path}`,
      lastModified: new Date(getRouteLastModified(path)),
      changeFrequency: 'weekly',
      priority: 0.85,
      images: [ogImageUrl],
    };
  });

  const templateRoutes: MetadataRoute.Sitemap = templates.map((template) => {
    const path = `/templates/${template.slug}`;
    return {
      url: `${baseUrl}${path}`,
      lastModified: new Date(getRouteLastModified(path)),
      changeFrequency: 'weekly',
      priority: 0.85,
      images: [ogImageUrl],
    };
  });

  return [
    ...staticRoutes,
    ...calculatorRoutes,
    ...comparisonRoutes,
    ...guideRoutes,
    ...templateRoutes,
  ];
}
