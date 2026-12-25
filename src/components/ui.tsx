'use client';

import React, { useCallback, useRef } from 'react';

/** Mono uppercase label with a signal dot. */
export const Eyebrow: React.FC<{ children: React.ReactNode; className?: string }> = ({ children, className = '' }) => (
  <span
    className={`inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-muted ${className}`}
  >
    <span className="relative flex h-1.5 w-1.5">
      <span className="absolute inset-0 rounded-full bg-accent animate-ping-soft" />
      <span className="relative h-1.5 w-1.5 rounded-full bg-accent" />
    </span>
    {children}
  </span>
);

/**
 * Fade + rise on mount. Pure CSS, so it plays on first paint
 * (no waiting for JavaScript / hydration).
 */
export const Reveal: React.FC<{
  children: React.ReactNode;
  delay?: number;
  className?: string;
}> = ({ children, delay = 0, className = '' }) => (
  <div className={`animate-rise ${className}`} style={delay ? { animationDelay: `${delay}s` } : undefined}>
    {children}
  </div>
);

/** Card that tracks the cursor with a soft ember spotlight (rAF-throttled). */
export const SpotlightCard: React.FC<
  React.HTMLAttributes<HTMLDivElement> & { as?: 'div' | 'article' }
> = ({ children, className = '', onMouseMove, as = 'div', ...rest }) => {
  const frame = useRef<number | null>(null);

  const handleMove = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      const el = e.currentTarget;
      const x = e.clientX;
      const y = e.clientY;
      if (frame.current === null) {
        frame.current = requestAnimationFrame(() => {
          frame.current = null;
          const rect = el.getBoundingClientRect();
          el.style.setProperty('--mx', `${x - rect.left}px`);
          el.style.setProperty('--my', `${y - rect.top}px`);
        });
      }
      onMouseMove?.(e);
    },
    [onMouseMove]
  );

  const Tag = as as 'div';
  return (
    <Tag onMouseMove={handleMove} className={`spotlight relative ${className}`} {...rest}>
      {children}
    </Tag>
  );
};

/** Large editorial page header. */
export const PageHeader: React.FC<{
  eyebrow: string;
  title: React.ReactNode;
  description?: React.ReactNode;
  aside?: React.ReactNode;
}> = ({ eyebrow, title, description, aside }) => (
  <header className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
    <div className="space-y-5">
      <Reveal>
        <Eyebrow>{eyebrow}</Eyebrow>
      </Reveal>
      <Reveal delay={0.03}>
        <h1 className="font-display text-5xl leading-[0.95] tracking-tight text-fg sm:text-6xl md:text-7xl">
          {title}
        </h1>
      </Reveal>
      {description && (
        <Reveal delay={0.06}>
          <p className="max-w-xl text-[15px] leading-relaxed text-muted">{description}</p>
        </Reveal>
      )}
    </div>
    {aside && <Reveal delay={0.09}>{aside}</Reveal>}
  </header>
);

/** Scroll container for content pages. */
export const PageShell: React.FC<{ children: React.ReactNode; className?: string }> = ({
  children,
  className = '',
}) => (
  <div className="flex-1 overflow-y-auto overscroll-contain scrollbar-thin [contain:content]">
    <div className={`mx-auto w-full px-5 py-10 sm:px-8 lg:px-12 lg:py-14 ${className}`}>{children}</div>
  </div>
);

/** Small mono chip. */
export const Chip: React.FC<{ children: React.ReactNode; className?: string }> = ({ children, className = '' }) => (
  <span
    className={`inline-flex items-center rounded-full border border-line bg-surface/60 px-2.5 py-1 font-mono text-[10.5px] text-muted transition-colors hover:border-accent/50 hover:text-fg ${className}`}
  >
    {children}
  </span>
);

/** Avatar wrapped in a slowly rotating gradient ring. */
export const RingAvatar: React.FC<{
  src?: string | null;
  alt?: string;
  size?: number;
  className?: string;
  priority?: boolean;
}> = ({ src, alt = '', size = 96, className = '', priority = false }) => (
  <div className={`relative shrink-0 ${className}`} style={{ width: size, height: size }}>
    <div
      className="absolute -inset-[3px] rounded-full will-change-transform animate-spin-slow"
      style={{
        background:
          'conic-gradient(from 0deg, var(--accent), var(--amber), var(--violet), transparent 70%, var(--accent))',
      }}
    />
    <div className="absolute inset-0 rounded-full bg-bg p-[3px]">
      {src ? (
        <img
          src={src}
          alt={alt}
          width={size}
          height={size}
          loading={priority ? 'eager' : 'lazy'}
          decoding="async"
          className="h-full w-full rounded-full object-cover"
          referrerPolicy="no-referrer"
        />
      ) : (
        <div className="h-full w-full rounded-full bg-surface-2" />
      )}
    </div>
  </div>
);
