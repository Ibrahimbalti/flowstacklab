import { ImageResponse } from 'next/og';
import { OG_LOGO_SRC } from '@/lib/og-logo';

// Brand card shown as the preview image on WhatsApp, Facebook, LinkedIn, X and
// Instagram. Keep this brand-first (logo + name + short tagline) so a shared
// link looks like FlowStackLab, not like one specific calculator page.
export const alt = 'FlowStackLab — independent pricing calculators and benchmarks for AI automation stacks';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          alignItems: 'center',
          backgroundColor: '#FFFDF9',
          color: '#201515',
          fontFamily: 'system-ui, -apple-system, sans-serif',
          padding: '72px',
          backgroundImage:
            'radial-gradient(circle at top right, rgba(255,79,0,0.08) 0%, rgba(255,79,0,0) 55%)',
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            marginBottom: '48px',
          }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={OG_LOGO_SRC} width={484} height={100} alt="" />
        </div>

        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '8px',
            fontSize: '48px',
            fontWeight: 600,
            lineHeight: 1.1,
            letterSpacing: '-0.025em',
            textAlign: 'center',
            maxWidth: '1000px',
          }}
        >
          <div style={{ color: '#201515' }}>Pricing calculators & honest benchmarks</div>
          <div style={{ color: '#FF4F00' }}>for AI automation stacks</div>
        </div>

        <div
          style={{
            marginTop: '28px',
            fontSize: '24px',
            lineHeight: 1.4,
            textAlign: 'center',
            maxWidth: '900px',
            color: '#6F6663',
          }}
        >
          n8n · Make.com · AI voice agents · VPS hosting · cold email
        </div>

        <div
          style={{
            position: 'absolute',
            bottom: '48px',
            left: 0,
            right: 0,
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            gap: '12px',
          }}
        >
          <div
            style={{
              display: 'flex',
              width: '8px',
              height: '8px',
              borderRadius: '50%',
              backgroundColor: '#FF4F00',
            }}
          />
          <div
            style={{
              display: 'flex',
              fontSize: '20px',
              textTransform: 'uppercase',
              letterSpacing: '0.18em',
              color: '#36302E',
              fontWeight: 600,
            }}
          >
            flowstacklab.cloud
          </div>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
