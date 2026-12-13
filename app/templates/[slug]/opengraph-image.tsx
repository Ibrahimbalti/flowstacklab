import { ImageResponse } from 'next/og';
import { getTemplateBySlug, templates } from '@/data/templates';
import { OG_CONTENT_TYPE, OG_SIZE, OgTemplate } from '@/lib/og-template';

export const alt = 'FlowStackLab free workflow template';
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export function generateStaticParams() {
  return templates.map((item) => ({ slug: item.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const template = getTemplateBySlug(slug);

  return new ImageResponse(
    OgTemplate({
      eyebrow: template ? `${template.platform} Template` : 'Workflow Template',
      title: template?.title ?? 'Free Workflow Template',
      footerItems: [
        'Import-ready JSON',
        template ? `~${template.estimatedSetupMinutes} min setup` : 'Free download',
      ],
      accent: 'Free',
    }),
    { ...size }
  );
}
