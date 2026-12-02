import { ImageResponse } from 'next/og';

export const alt = 'FlowStackLab — n8n vs Make.com Pricing Calculators & AI Automation Benchmarks';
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
          justifyContent: 'space-between',
          backgroundColor: '#FAF9F6',
          padding: '64px',
          color: '#111827',
          fontFamily: 'system-ui, -apple-system, sans-serif',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '5px' }}>
            <div style={{ width: '36px', height: '8px', backgroundColor: '#111827', borderRadius: '2px' }} />
            <div style={{ width: '25px', height: '8px', backgroundColor: '#1D4ED8', borderRadius: '2px' }} />
            <div style={{ width: '15px', height: '8px', backgroundColor: '#047857', borderRadius: '2px' }} />
          </div>
          <div style={{ fontSize: '28px', fontWeight: 700, letterSpacing: '-0.02em' }}>
            FlowStackLab
          </div>
          <div
            style={{
              marginLeft: '12px',
              paddingLeft: '16px',
              borderLeft: '2px solid #D1D5DB',
              fontSize: '18px',
              color: '#6B7280',
              textTransform: 'uppercase',
              letterSpacing: '0.12em',
            }}
          >
            flowstacklab.cloud
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', maxWidth: '980px' }}>
          <div
            style={{
              fontSize: '58px',
              fontWeight: 700,
              lineHeight: 1.08,
              letterSpacing: '-0.03em',
              color: '#0A0A0A',
            }}
          >
            n8n vs Make.com Pricing Calculators &amp; AI Automation Benchmarks
          </div>
          <div style={{ fontSize: '26px', color: '#4B5563', lineHeight: 1.4 }}>
            Interactive unit-economics calculators, VPS self-hosting benchmarks, and free n8n &amp;
            Make.com JSON templates.
          </div>
        </div>

        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            borderTop: '2px solid #E5E7EB',
            paddingTop: '24px',
            fontSize: '20px',
            color: '#374151',
          }}
        >
          <div style={{ display: 'flex', gap: '36px' }}>
            <span>Self-Hosted n8n: $4.99/mo</span>
            <span>n8n Cloud: $145/mo</span>
            <span>Make.com: $219/mo</span>
          </div>
          <div style={{ color: '#047857', fontWeight: 700 }}>25k runs &times; 10 steps</div>
        </div>
      </div>
    ),
    { ...size }
  );
}
