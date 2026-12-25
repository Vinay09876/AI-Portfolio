import React from 'react';

/**
 * Slow-drifting aurora, a faint blueprint grid and film grain.
 * Sits behind the whole app (parent must be `isolate`).
 *
 * Performance: no `filter: blur()` and no blend modes — the soft look comes from
 * wide radial gradients, and only `transform` is animated so it stays on the GPU
 * compositor and never triggers repaints.
 */
export const AmbientBackground: React.FC = () => {
  return (
    <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden" aria-hidden="true">
      <div className="absolute inset-0" style={{ opacity: 'var(--aurora-opacity)' }}>
        <div
          className="absolute -top-[35%] -left-[5%] h-[80vmax] w-[80vmax] rounded-full will-change-transform animate-aurora-a"
          style={{ background: 'radial-gradient(closest-side, color-mix(in oklab, var(--accent) 50%, transparent), transparent)' }}
        />
        <div
          className="absolute top-[15%] -right-[30%] h-[75vmax] w-[75vmax] rounded-full will-change-transform animate-aurora-b"
          style={{ background: 'radial-gradient(closest-side, color-mix(in oklab, var(--violet) 40%, transparent), transparent)' }}
        />
        <div
          className="absolute -bottom-[45%] left-[15%] h-[70vmax] w-[70vmax] rounded-full will-change-transform animate-aurora-c"
          style={{ background: 'radial-gradient(closest-side, color-mix(in oklab, var(--amber) 40%, transparent), transparent)' }}
        />
      </div>
      <div className="absolute inset-0 bg-grid mask-radial opacity-60" />
      <div className="absolute inset-0 grain" />
    </div>
  );
};
