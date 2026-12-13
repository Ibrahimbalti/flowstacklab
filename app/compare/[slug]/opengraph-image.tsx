import { ImageResponse } from 'next/og';
import { comparisons, getComparisonBySlug } from '@/data/comparisons';
import { OG_CONTENT_TYPE, OG_SIZE, OgTemplate } from '@/lib/og-template';

export const alt = 'FlowStackLab head-to-head benchmark';
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export function generateStaticParams() {
  return comparisons.map((entry) => ({ slug: entry.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const entry = getComparisonBySlug(slug);

  return new ImageResponse(
    OgTemplate({
      eyebrow: entry?.eyebrow ?? 'Head-to-Head Benchmark',
      title: entry ? `${entry.toolA.name} vs ${entry.toolB.name}` : 'Tool Comparison',
      footerItems: ['Pricing', 'Limits', 'Verdict'],
      accent: entry ? `Updated ${entry.updatedAt}` : undefined,
    }),
    { ...size }
  );
}
