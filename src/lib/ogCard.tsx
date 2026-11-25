import React from 'react';

export interface OgCardProps {
  badge: string;
  title: string;
  subtitle: string;
  footerLeft?: string;
  accentPill?: string;
}

function sanitizeSatoriText(input: string): string {
  return input
    .replace(/➔|→/g, '->')
    .replace(/•|·/g, '|')
    .replace(/—|–/g, '-')
    .replace(/[^\x20-\x7E]/g, '');
}

export function renderNexKitOgCard({
  badge,
  title,
  subtitle,
  footerLeft = '100% Client-Side | Zero Telemetry | Free Forever',
  accentPill = 'nexkit.dev',
}: OgCardProps) {
  const cleanBadge = sanitizeSatoriText(badge);
  const cleanTitle = sanitizeSatoriText(title);
  const cleanSub = sanitizeSatoriText(subtitle);
  const cleanFooter = sanitizeSatoriText(footerLeft);
  const cleanPill = sanitizeSatoriText(accentPill);

  const safeTitle = cleanTitle.length > 76 ? cleanTitle.slice(0, 73) + '...' : cleanTitle;
  const safeSub = cleanSub.length > 150 ? cleanSub.slice(0, 147) + '...' : cleanSub;

  return (
    <div
      style={{
        width: '1200px',
        height: '630px',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        padding: '60px 68px',
        backgroundColor: '#f4f3f0',
        backgroundImage:
          'radial-gradient(circle at 88% 18%, rgba(255, 87, 34, 0.16) 0%, rgba(255, 87, 34, 0) 48%), radial-gradient(circle at 12% 85%, rgba(17, 24, 39, 0.08) 0%, rgba(17, 24, 39, 0) 50%)',
        color: '#111827',
        fontFamily: 'sans-serif',
      }}
    >
      {/* Top Brand Header */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          width: '100%',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
          <div
            style={{
              width: '48px',
              height: '48px',
              borderRadius: '14px',
              backgroundColor: '#111827',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <svg width="26" height="26" viewBox="0 0 26 26" fill="none">
              <polygon points="13,2 17,6 13,10 9,6" fill="#f8f7f4" />
              <polygon points="20,9 24,13 20,17 16,13" fill="#f8f7f4" />
              <polygon points="13,16 17,20 13,24 9,20" fill="#f8f7f4" />
              <polygon points="6,9 10,13 6,17 2,13" fill="#f8f7f4" />
              <polygon points="13,10 16,13 13,16 10,13" fill="#ff5722" />
            </svg>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <span
              style={{
                fontSize: '28px',
                fontWeight: 900,
                letterSpacing: '-0.03em',
                color: '#111827',
              }}
            >
              NEXKIT
            </span>
            <span
              style={{
                fontSize: '13px',
                fontWeight: 700,
                letterSpacing: '0.08em',
                textTransform: 'uppercase',
                padding: '4px 10px',
                borderRadius: '8px',
                backgroundColor: '#fff7ed',
                color: '#c2410c',
                border: '1px solid #fed7aa',
              }}
            >
              BY NEXVORO
            </span>
          </div>
        </div>

        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            padding: '8px 18px',
            borderRadius: '999px',
            backgroundColor: '#ffffff',
            border: '1px solid #e5e4df',
            fontSize: '16px',
            fontWeight: 700,
            color: '#111827',
          }}
        >
          <span
            style={{
              width: '10px',
              height: '10px',
              borderRadius: '999px',
              backgroundColor: '#10b981',
            }}
          />
          <span>{cleanPill}</span>
        </div>
      </div>

      {/* Main Card Content */}
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          gap: '20px',
          padding: '42px 48px',
          borderRadius: '32px',
          backgroundColor: '#ffffff',
          border: '2px solid #e5e4df',
          boxShadow: '0 24px 48px rgba(17, 24, 39, 0.06)',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center' }}>
          <span
            style={{
              padding: '6px 16px',
              borderRadius: '999px',
              backgroundColor: '#ffedd5',
              color: '#c2410c',
              border: '1px solid #fed7aa',
              fontSize: '15px',
              fontWeight: 700,
              letterSpacing: '0.06em',
              textTransform: 'uppercase',
            }}
          >
            {cleanBadge}
          </span>
        </div>

        <div
          style={{
            fontSize: safeTitle.length > 48 ? '46px' : '54px',
            fontWeight: 900,
            lineHeight: 1.12,
            letterSpacing: '-0.03em',
            color: '#111827',
          }}
        >
          {safeTitle}
        </div>

        <div
          style={{
            fontSize: '22px',
            lineHeight: 1.42,
            color: '#475569',
            maxWidth: '960px',
          }}
        >
          {safeSub}
        </div>
      </div>

      {/* Bottom Trust Strip */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          width: '100%',
          fontSize: '17px',
          fontWeight: 600,
          color: '#475569',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <span
            style={{
              width: '12px',
              height: '12px',
              borderRadius: '999px',
              backgroundColor: '#ff5722',
            }}
          />
          <span>{cleanFooter}</span>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#111827', fontWeight: 800 }}>
          <span>Engineered by Nexvoro Studio</span>
        </div>
      </div>
    </div>
  );
}
