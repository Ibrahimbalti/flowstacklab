import { ImageResponse } from 'next/og';
import { getGuideBySlug, guides } from '@/data/guides';
import { OG_CONTENT_TYPE, OG_SIZE, OgTemplate } from '@/lib/og-template';

export const alt = 'FlowStackLab ranked stack guide';
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export function generateStaticParams() {
  return guides.map((guide) => ({ slug: guide.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const guide = getGuideBySlug(slug);

  return new ImageResponse(
    OgTemplate({
      eyebrow: guide?.eyebrow ?? 'Ranked Stack Guide',
      title: guide?.title ?? 'Ranked Stack Guide',
      footerItems: ['Ranked picks', 'Setup steps', 'Verified pricing'],
      accent: 'Guide',
    }),
    { ...size }
  );
}
