'use client';

import React from 'react';
import { usePathname } from 'next/navigation';
import { Menu } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { LogoMark } from './Logo';

const PAGE_TITLES: Record<string, string> = {
  '/projects': 'Projects',
  '/experience': 'Experience',
  '/about': 'About',
  '/contact': 'Contact Vinay',
  '/feedback': 'Feedback',
};

export const MobileHeader: React.FC = () => {
  const pathname = usePathname();
  const { setMobileSidebarOpen } = useApp();

  if (pathname === '/') return null;

  const title = PAGE_TITLES[pathname] ?? 'AI Portfolio';

  return (
    <header className="glass lg:hidden z-30 flex h-14 shrink-0 select-none items-center gap-3 border-b border-line px-4">
      <button
        onClick={() => setMobileSidebarOpen(true)}
        id="mobile-menu-btn-page"
        className="-ml-2 rounded-lg p-2 text-muted transition-colors hover:bg-surface-2 hover:text-fg cursor-pointer"
        title="Open sidebar"
      >
        <Menu className="h-5 w-5" />
      </button>
      <LogoMark size={26} animated={false} />
      <span className="truncate font-display text-xl text-fg">
        {title}
      </span>
    </header>
  );
};
