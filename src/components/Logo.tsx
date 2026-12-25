import React from 'react';

interface LogoMarkProps {
  size?: number;
  className?: string;
  /** Pulse the signal dot */
  animated?: boolean;
}

/**
 * The "V-signal" mark: a hand-drawn V whose right stroke ends in a live
 * signal dot — Vinay + an always-on assistant.
 */
export const LogoMark: React.FC<LogoMarkProps> = ({ size = 32, className = '', animated = true }) => {
  return (
    <span
      className={`relative inline-flex items-center justify-center shrink-0 rounded-[30%] bg-fg text-bg ${className}`}
      style={{ width: size, height: size }}
      aria-hidden="true"
    >
      <svg viewBox="0 0 32 32" width={size} height={size} fill="none">
        <path
          d="M8.5 9.5 L15 23 L21.5 12.5"
          stroke="currentColor"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="23.6" cy="9" r="2.9" fill="var(--accent)" />
      </svg>
      {animated && (
        <span
          className="absolute rounded-full bg-accent animate-ping-soft"
          style={{
            width: size * 0.18,
            height: size * 0.18,
            left: `${(23.6 / 32) * 100}%`,
            top: `${(9 / 32) * 100}%`,
            marginLeft: -(size * 0.09),
            marginTop: -(size * 0.09),
          }}
        />
      )}
    </span>
  );
};
