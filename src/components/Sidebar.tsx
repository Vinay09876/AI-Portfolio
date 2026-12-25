'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { motion } from 'motion/react';
import { useApp } from '../context/AppContext';
import { Chat } from '../data/portfolio';
import { LogoMark } from './Logo';
import {
  MessageSquare,
  Plus,
  Mail,
  Settings,
  Trash2,
  Edit2,
  Check,
  X,
  PanelLeftClose,
  PanelLeftOpen,
  HeartHandshake,
  FolderCode,
  Briefcase,
  User,
  type LucideIcon
} from 'lucide-react';

interface NavItem {
  href: string;
  id: string;
  title: string;
  label: string;
  icon: LucideIcon;
}

const NAV_ITEMS: NavItem[] = [
  { href: '/', id: 'sidebar-tab-chat', title: 'Assistant Chat', label: 'AI Assistant', icon: MessageSquare },
  { href: '/projects', id: 'sidebar-tab-projects', title: 'My Projects', label: 'Projects', icon: FolderCode },
  { href: '/experience', id: 'sidebar-tab-experience', title: 'Work Experience', label: 'Experience', icon: Briefcase },
  { href: '/about', id: 'sidebar-tab-about', title: 'About Me', label: 'About', icon: User },
  { href: '/contact', id: 'sidebar-tab-contact', title: 'Contact Me', label: 'Contact Vinay', icon: Mail },
  { href: '/feedback', id: 'sidebar-tab-feedback', title: 'Send Feedback', label: 'Feedback', icon: HeartHandshake },
];

const Tip: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <span className="pointer-events-none absolute left-full z-50 ml-3 whitespace-nowrap rounded-md bg-fg px-2.5 py-1 font-mono text-[11px] text-bg opacity-0 shadow-lg transition-all duration-200 -translate-x-1 group-hover:translate-x-0 group-hover:opacity-100">
    {children}
  </span>
);

export const Sidebar: React.FC = () => {
  const pathname = usePathname();
  const router = useRouter();

  const {
    portfolio,
    sidebarExpanded,
    setSidebarExpanded,
    mobileSidebarOpen,
    setMobileSidebarOpen,
    setSettingsOpen,
    chats,
    activeChatId,
    setActiveChatId,
    createNewChat,
    deleteChat,
    renameChat
  } = useApp();

  // Local state for inline renaming
  const [editingChatId, setEditingChatId] = useState<string | null>(null);
  const [editTitle, setEditTitle] = useState('');

  const handleStartRename = (e: React.MouseEvent, chat: Chat) => {
    e.stopPropagation();
    setEditingChatId(chat.id);
    setEditTitle(chat.title);
  };

  const handleSaveRename = (e: React.MouseEvent, chatId: string) => {
    e.stopPropagation();
    if (editTitle.trim()) {
      renameChat(chatId, editTitle.trim());
    }
    setEditingChatId(null);
  };

  const handleCancelRename = (e: React.MouseEvent) => {
    e.stopPropagation();
    setEditingChatId(null);
  };

  const handleSelectChat = (chatId: string) => {
    setActiveChatId(chatId);
    router.push('/');
    setMobileSidebarOpen(false); // Close drawer on mobile click
  };

  // Group chats by date helper
  const groupChats = () => {
    const groups: { [key: string]: Chat[] } = {
      Today: [],
      Yesterday: [],
      'Previous 7 Days': [],
      Older: []
    };

    const now = new Date();
    const startOfToday = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime();
    const startOfYesterday = startOfToday - 24 * 60 * 60 * 1000;
    const startOfSevenDaysAgo = startOfToday - 7 * 24 * 60 * 60 * 1000;

    // Sort chats by date descending
    const sortedChats = [...chats].sort(
      (a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
    );

    sortedChats.forEach((chat) => {
      const chatTime = new Date(chat.created_at).getTime();
      if (chatTime >= startOfToday) {
        groups['Today'].push(chat);
      } else if (chatTime >= startOfYesterday) {
        groups['Yesterday'].push(chat);
      } else if (chatTime >= startOfSevenDaysAgo) {
        groups['Previous 7 Days'].push(chat);
      } else {
        groups['Older'].push(chat);
      }
    });

    return groups;
  };

  const groupedChats = groupChats();
  const expanded = sidebarExpanded || mobileSidebarOpen;

  const sidebarWidthClass = sidebarExpanded ? 'w-[272px]' : 'w-[76px]';

  return (
    <>
      {/* Sidebar overlay for Mobile Backdrop */}
      {mobileSidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/40 transition-opacity duration-300 lg:hidden animate-fade-in"
          onClick={() => setMobileSidebarOpen(false)}
          id="mobile-sidebar-backdrop"
        />
      )}

      {/* Sidebar Container */}
      <aside
        id="app-sidebar"
        className={`fixed inset-y-0 left-0 z-50 flex flex-col border-r border-line bg-surface transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]
          lg:static lg:bg-surface/85 ${sidebarWidthClass}
          ${mobileSidebarOpen ? 'translate-x-0 w-[288px]' : '-translate-x-full lg:translate-x-0'}
        `}
      >
        {/* Top Header Section */}
        <div className={`flex min-h-[68px] items-center px-4 ${expanded ? 'justify-between' : 'justify-center'}`}>
          {expanded ? (
            <Link href="/" onClick={() => setMobileSidebarOpen(false)} className="group flex min-w-0 items-center gap-3">
              <LogoMark size={34} className="transition-transform duration-500 group-hover:-rotate-6" />
              <div className="flex min-w-0 flex-col leading-none">
                <span className="truncate font-display text-[19px] text-fg">
                  {portfolio.profile?.name ?? 'Loading...'}
                </span>
                <span className="mt-1 font-mono text-[10px] uppercase tracking-[0.2em] text-subtle">
                  AI Portfolio
                </span>
              </div>
            </Link>
          ) : (
            <button
              onClick={() => setSidebarExpanded(true)}
              className="group relative hidden lg:block cursor-pointer"
              title="Expand Sidebar"
            >
              <LogoMark size={36} />
            </button>
          )}

          {/* Toggle Button for Desktop */}
          {expanded && (
            <button
              onClick={() => setSidebarExpanded(!sidebarExpanded)}
              id="sidebar-toggle-btn"
              className="hidden lg:flex items-center justify-center rounded-lg p-1.5 text-subtle transition-colors hover:bg-surface-2 hover:text-fg cursor-pointer"
              title={sidebarExpanded ? "Collapse Sidebar" : "Expand Sidebar"}
            >
              {sidebarExpanded ? <PanelLeftClose className="h-4 w-4" /> : <PanelLeftOpen className="h-4 w-4" />}
            </button>
          )}

          {/* Close Button for Mobile Drawer */}
          <button
            onClick={() => setMobileSidebarOpen(false)}
            id="sidebar-close-mobile-btn"
            className="lg:hidden flex items-center justify-center rounded-lg p-1.5 text-subtle transition-colors hover:bg-surface-2 hover:text-fg"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Action Button Section */}
        <div className="shrink-0 space-y-1 px-3 pb-3">
          <button
            onClick={() => {
              createNewChat();
              setMobileSidebarOpen(false);
            }}
            id="new-chat-btn"
            className={`group relative flex items-center overflow-hidden bg-fg text-bg font-medium transition-all duration-300 cursor-pointer hover:shadow-[0_8px_30px_-8px_var(--accent)]
              ${expanded
                ? 'w-full gap-3 rounded-xl py-2.5 pl-2.5 pr-4 text-sm'
                : 'mx-auto h-11 w-11 justify-center rounded-xl'
              }`}
            title="Start New Chat"
          >
            <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/15 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
            <span className={`flex items-center justify-center rounded-lg bg-accent text-white transition-transform duration-300 group-hover:rotate-90 ${expanded ? 'h-7 w-7' : 'h-7 w-7'}`}>
              <Plus className="h-4 w-4 shrink-0" strokeWidth={2.5} />
            </span>
            {expanded && <span>New Chat</span>}
          </button>

          {/* Core Tabs Menu */}
          <nav className="space-y-0.5 pt-4">
            {expanded && (
              <div className="px-3 pb-2 font-mono text-[10px] uppercase tracking-[0.2em] text-subtle">Navigate</div>
            )}
            {NAV_ITEMS.map((item, idx) => {
              const isActive = pathname === item.href;
              const Icon = item.icon;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileSidebarOpen(false)}
                  id={item.id}
                  title={item.title}
                  className={`group relative flex items-center rounded-xl text-sm transition-colors duration-200
                    ${expanded ? 'gap-3 px-3 py-2.5' : 'mx-auto h-11 w-11 justify-center'}
                    ${isActive ? 'text-fg' : 'text-muted hover:text-fg'}`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="sidebar-active-pill"
                      className="absolute inset-0 rounded-xl border border-line bg-surface shadow-[0_1px_0_0_var(--line)]"
                      transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                    />
                  )}
                  {isActive && expanded && (
                    <motion.span
                      layoutId="sidebar-active-bar"
                      className="absolute left-0 top-1/2 h-4 w-[3px] -translate-y-1/2 rounded-r-full bg-accent"
                    />
                  )}
                  <Icon
                    className={`relative h-[18px] w-[18px] shrink-0 transition-all duration-300 group-hover:scale-110 ${isActive ? 'text-accent' : ''}`}
                    strokeWidth={isActive ? 2.2 : 1.8}
                  />
                  {expanded ? (
                    <>
                      <span className="relative flex-1 font-medium">{item.label}</span>
                      <span className={`relative font-mono text-[10px] transition-colors ${isActive ? 'text-accent' : 'text-subtle/70 group-hover:text-subtle'}`}>
                        0{idx + 1}
                      </span>
                    </>
                  ) : (
                    <Tip>{item.label}</Tip>
                  )}
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Middle Section: Scrollable Chat History List */}
        <div className={`flex-1 px-3 py-2 scrollbar-thin ${expanded ? 'overflow-y-auto' : 'overflow-visible'}`}>
          {expanded ? (
            <div className="space-y-5">
              {Object.entries(groupedChats).map(([groupName, groupChatsList]) => {
                if (groupChatsList.length === 0) return null;

                return (
                  <div key={groupName} className="space-y-1">
                    <h5 className="flex items-center gap-2 px-3 pb-1 font-mono text-[10px] uppercase tracking-[0.2em] text-subtle">
                      {groupName}
                      <span className="h-px flex-1 bg-line" />
                    </h5>
                    <div className="space-y-0.5">
                      {groupChatsList.map((chat) => {
                        const isSelected = activeChatId === chat.id && pathname === '/';
                        const isEditing = editingChatId === chat.id;

                        return (
                          <div
                            key={chat.id}
                            onClick={() => handleSelectChat(chat.id)}
                            className={`group/item relative flex items-center justify-between overflow-hidden rounded-lg px-3 py-2 text-[13px] cursor-pointer transition-all duration-150
                              ${isSelected
                                ? 'bg-surface-2/80 text-fg'
                                : 'text-muted hover:bg-surface-2/50 hover:text-fg'
                              }`}
                          >
                            <div className="flex min-w-0 flex-1 items-center gap-2.5">
                              <span
                                className={`h-1.5 w-1.5 shrink-0 rounded-full transition-colors ${isSelected ? 'bg-accent' : 'bg-line-strong group-hover/item:bg-subtle'}`}
                              />
                              {isEditing ? (
                                <input
                                  type="text"
                                  value={editTitle}
                                  onChange={(e) => setEditTitle(e.target.value)}
                                  onClick={(e) => e.stopPropagation()}
                                  onKeyDown={(e) => {
                                    if (e.key === 'Enter') handleSaveRename(e as any, chat.id);
                                    if (e.key === 'Escape') handleCancelRename(e as any);
                                  }}
                                  className="w-full rounded-md border border-accent bg-surface px-1.5 py-0.5 text-[12px] text-fg focus:outline-none"
                                  autoFocus
                                />
                              ) : (
                                <span className="truncate pr-4">{chat.title}</span>
                              )}
                            </div>

                            {/* Hover Actions */}
                            {!isEditing && (
                              <div className="absolute right-1 top-1/2 hidden h-full -translate-y-1/2 items-center gap-0.5 bg-gradient-to-l from-surface-2 via-surface-2 to-transparent pl-6 pr-1 group-hover/item:flex">
                                <button
                                  onClick={(e) => handleStartRename(e, chat)}
                                  className="rounded-md p-1 text-subtle transition-colors hover:bg-surface hover:text-fg"
                                  title="Rename chat"
                                >
                                  <Edit2 className="h-3 w-3" />
                                </button>
                                <button
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    deleteChat(chat.id);
                                  }}
                                  className="rounded-md p-1 text-subtle transition-colors hover:bg-surface hover:text-accent"
                                  title="Delete chat"
                                >
                                  <Trash2 className="h-3 w-3" />
                                </button>
                              </div>
                            )}

                            {isEditing && (
                              <div className="ml-1 flex shrink-0 items-center gap-0.5">
                                <button
                                  onClick={(e) => handleSaveRename(e, chat.id)}
                                  className="rounded-md bg-accent p-1 text-white transition-opacity hover:opacity-90"
                                >
                                  <Check className="h-3 w-3" />
                                </button>
                                <button
                                  onClick={handleCancelRename}
                                  className="rounded-md bg-surface p-1 text-muted transition-colors hover:text-fg"
                                >
                                  <X className="h-3 w-3" />
                                </button>
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </div>
                );
              })}

              {chats.length === 0 && (
                <div className="mx-1 rounded-xl border border-dashed border-line-strong px-4 py-6 text-center">
                  <p className="font-display text-lg italic text-muted">Nothing here yet.</p>
                  <p className="mt-1 font-mono text-[10px] uppercase tracking-wider text-subtle">No chat history. Start a new conversation!</p>
                </div>
              )}
            </div>
          ) : (
            // Collapsed view icons representation
            <div className="flex flex-col items-center gap-3 py-3">
              <span className="block h-px w-6 bg-line-strong" />
              {chats.length > 0 && (
                <div className="space-y-1.5">
                  {chats.slice(0, 5).map((chat) => {
                    const isSelected = activeChatId === chat.id && pathname === '/';
                    return (
                      <button
                        key={chat.id}
                        onClick={() => handleSelectChat(chat.id)}
                        className={`group relative flex h-10 w-10 items-center justify-center rounded-xl transition-all duration-200
                          ${isSelected
                            ? 'bg-surface-2 text-accent'
                            : 'text-subtle hover:bg-surface-2 hover:text-fg'}`}
                      >
                        <MessageSquare className="h-4 w-4" />
                        <Tip>{chat.title}</Tip>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          )}
        </div>

        {/* Sticky Bottom Section */}
        <div className="shrink-0 border-t border-line p-3">
          {expanded ? (
            <div className="flex items-center justify-between gap-2.5 rounded-xl p-1.5 transition-colors hover:bg-surface-2/50">
              <div className="flex items-center gap-2.5 overflow-hidden">
                <div className="relative">
                  {portfolio.profile?.avatar_url ? (
                    <img
                      src={portfolio.profile.avatar_url}
                      alt={portfolio.profile.name}
                      className="h-9 w-9 rounded-full object-cover ring-2 ring-line"
                    />
                  ) : (
                    <div className="h-9 w-9 rounded-full bg-surface-2 ring-2 ring-line" />
                  )}
                  <span className="absolute -bottom-0.5 -right-0.5 h-3 w-3 rounded-full border-2 border-surface bg-accent" />
                </div>
                <div className="flex min-w-0 flex-col">
                  <span className="truncate text-[13px] font-semibold text-fg">
                    Visitor Account
                  </span>
                  <span className="font-mono text-[10px] uppercase tracking-wider text-subtle">
                    Connected
                  </span>
                </div>
              </div>

              {/* Settings Action */}
              <button
                onClick={() => setSettingsOpen(true)}
                id="sidebar-settings-btn"
                className="rounded-lg p-2 text-subtle transition-all hover:bg-surface hover:text-fg cursor-pointer"
                title="Settings"
              >
                <Settings className="h-[18px] w-[18px] transition-transform duration-500 hover:rotate-90" />
              </button>
            </div>
          ) : (
            <div className="flex flex-col items-center gap-2.5">
              {portfolio.profile?.avatar_url ? (
                <img
                  src={portfolio.profile.avatar_url}
                  alt={portfolio.profile.name}
                  className="h-9 w-9 rounded-full object-cover ring-2 ring-line"
                  title="Visitor Account"
                />
              ) : (
                <div
                  className="h-9 w-9 rounded-full bg-surface-2 ring-2 ring-line"
                  title="Visitor Account"
                />
              )}
              <button
                onClick={() => setSettingsOpen(true)}
                className="group relative flex h-10 w-10 items-center justify-center rounded-xl text-subtle transition-all hover:bg-surface-2 hover:text-fg cursor-pointer"
                title="Settings"
              >
                <Settings className="h-[18px] w-[18px] transition-transform duration-500 group-hover:rotate-90" />
                <Tip>Settings</Tip>
              </button>
            </div>
          )}
        </div>
      </aside>
    </>
  );
};
