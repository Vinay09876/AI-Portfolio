import { ImageResponse } from 'next/og';

export const alt = 'Vinay Ippakayala — Frontend Developer · AI Portfolio';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '72px 80px',
          backgroundColor: '#0b0a09',
          backgroundImage:
            'radial-gradient(circle at 12% 0%, rgba(255,90,43,0.55), transparent 45%), radial-gradient(circle at 100% 100%, rgba(139,115,255,0.45), transparent 45%), radial-gradient(circle at 60% 120%, rgba(255,180,58,0.35), transparent 40%)',
          color: '#efe9de',
          fontFamily: 'Georgia, serif',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
          <div
            style={{
              width: 72,
              height: 72,
              borderRadius: 22,
              background: '#efe9de',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <svg width="60" height="60" viewBox="0 0 32 32" fill="none">
              <path d="M8.5 9.5 L15 23 L21.5 12.5" stroke="#0b0a09" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
              <circle cx="23.6" cy="9" r="2.9" fill="#ff5a2b" />
            </svg>
          </div>
          <div style={{ display: 'flex', fontSize: 22, letterSpacing: 6, textTransform: 'uppercase', color: 'rgba(239,233,222,0.6)', fontFamily: 'monospace' }}>
            AI Portfolio
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div style={{ display: 'flex', fontSize: 104, lineHeight: 1, letterSpacing: -2 }}>Vinay Ippakayala</div>
          <div style={{ display: 'flex', fontSize: 52, fontStyle: 'italic', color: '#ff7c55', marginTop: 18 }}>
            Frontend Developer
          </div>
        </div>

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', fontFamily: 'monospace' }}>
          <div style={{ display: 'flex', fontSize: 26, color: 'rgba(239,233,222,0.75)' }}>
            React.js · Next.js · TypeScript · Redux Toolkit
          </div>
          <div style={{ display: 'flex', fontSize: 22, color: 'rgba(239,233,222,0.5)' }}>Mumbai, India</div>
        </div>
      </div>
    ),
    size
  );
}
