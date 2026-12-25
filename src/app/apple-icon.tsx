import { ImageResponse } from 'next/og';

export const size = { width: 180, height: 180 };
export const contentType = 'image/png';

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          background: 'radial-gradient(circle at 75% 25%, rgba(255,90,43,0.35), #0b0a09 60%)',
          backgroundColor: '#0b0a09',
        }}
      >
        <svg width="132" height="132" viewBox="0 0 32 32" fill="none">
          <path d="M8.5 9.5 L15 23 L21.5 12.5" stroke="#efe9de" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="23.6" cy="9" r="2.9" fill="#ff5a2b" />
        </svg>
      </div>
    ),
    size
  );
}
