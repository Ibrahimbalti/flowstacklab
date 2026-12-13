import type { ReactElement } from 'react';

export const OG_SIZE = { width: 1200, height: 630 };
export const OG_CONTENT_TYPE = 'image/png';

interface OgTemplateProps {
  eyebrow: string;
  title: string;
  /** Short chips shown along the bottom rule, e.g. tool names or metrics. */
  footerItems: string[];
  /** Accent text pinned to the bottom-right. */
  accent?: string;
}

/**
 * Shared Open Graph card layout for FlowStackLab routes.
 * Returns a satori-compatible JSX tree (every multi-child node sets display:flex).
 */
export function OgTemplate({ eyebrow, title, footerItems, accent }: OgTemplateProps): ReactElement {
  return (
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
          <div style={{ display: 'flex', fontSize: '30px', fontWeight: 700, letterSpacing: '-0.04em' }}>
            flowstacklab
          </div>
        </div>
        <div
          style={{
            display: 'flex',
            fontSize: '18px',
            color: '#6F6663',
            textTransform: 'uppercase',
            letterSpacing: '0.1em',
          }}
        >
          flowstacklab.cloud
        </div>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '18px', maxWidth: '1040px' }}>
        <div
          style={{
            display: 'flex',
            fontSize: '22px',
            fontWeight: 600,
            textTransform: 'uppercase',
            letterSpacing: '0.08em',
            color: '#FF4F00',
          }}
        >
          {eyebrow}
        </div>
        <div
          style={{
            display: 'flex',
            fontSize: '58px',
            fontWeight: 500,
            lineHeight: 1.06,
            letterSpacing: '-0.035em',
            color: '#201515',
          }}
        >
          {title}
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
          {footerItems.map((item) => (
            <span key={item} style={{ display: 'flex' }}>
              {item}
            </span>
          ))}
        </div>
        {accent ? (
          <div style={{ display: 'flex', color: '#FF4F00', fontWeight: 700 }}>{accent}</div>
        ) : null}
      </div>
    </div>
  );
}
