'use client';

import React from 'react';
import { usePathname } from 'next/navigation';
import { Menu } from 'lucide-react';
import { useApp } from '../context/AppContext';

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
    <header className="lg:hidden h-14 border-b border-slate-200 dark:border-zinc-900 bg-white dark:bg-zinc-950 flex items-center gap-3 px-4 shrink-0 z-30 select-none">
      <button
        onClick={() => setMobileSidebarOpen(true)}
        id="mobile-menu-btn-page"
        className="p-2 -ml-2 rounded-lg text-slate-500 dark:text-zinc-400 hover:bg-slate-100 dark:hover:bg-zinc-900 transition-colors cursor-pointer"
        title="Open sidebar"
      >
        <Menu className="w-5 h-5" />
      </button>
      <span className="text-sm font-bold text-slate-800 dark:text-zinc-100 truncate">
        {title}
      </span>
    </header>
  );
};
