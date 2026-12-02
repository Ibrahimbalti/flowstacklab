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
          backgroundColor: '#FFFDF9',
          padding: '64px',
          color: '#201515',
          fontFamily: 'system-ui, -apple-system, sans-serif',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: '4px' }}>
            <div style={{ width: '18px', height: '5px', backgroundColor: '#FF4F00' }} />
            <div style={{ fontSize: '30px', fontWeight: 700, letterSpacing: '-0.04em' }}>
              flowstacklab
            </div>
          </div>
          <div
            style={{
              fontSize: '18px',
              color: '#6F6663',
              textTransform: 'uppercase',
              letterSpacing: '0.1em',
            }}
          >
            flowstacklab.cloud
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', maxWidth: '1040px' }}>
          <div
            style={{
              fontSize: '64px',
              fontWeight: 500,
              lineHeight: 1.04,
              letterSpacing: '-0.04em',
              color: '#201515',
            }}
          >
            n8n vs Make.com pricing for AI workflow stacks.
          </div>
          <div
            style={{
              fontSize: '64px',
              fontWeight: 500,
              lineHeight: 1.04,
              letterSpacing: '-0.04em',
              color: '#FF4F00',
            }}
          >
            Benchmark on FlowStackLab.
          </div>
        </div>

        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            borderTop: '2px solid #201515',
            paddingTop: '24px',
            fontSize: '20px',
            color: '#36302E',
          }}
        >
          <div style={{ display: 'flex', gap: '36px' }}>
            <span>Self-Hosted n8n: $4.99/mo</span>
            <span>n8n Cloud: $145/mo</span>
            <span>Make.com: $219/mo</span>
          </div>
          <div style={{ color: '#FF4F00', fontWeight: 700 }}>25k runs &times; 10 steps</div>
        </div>
      </div>
    ),
    { ...size }
  );
}
