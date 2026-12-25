'use client';

import React, { useState } from 'react';
import { motion } from 'motion/react';
import { useApp, ThemeType } from '../context/AppContext';
import { X, Sun, Moon, Laptop, Trash2, User, Mail, ShieldAlert } from 'lucide-react';

export const SettingsModal: React.FC = () => {
  const {
    settingsOpen,
    setSettingsOpen,
    theme,
    setTheme,
    clearChatHistory
  } = useApp();

  const [confirmClear, setConfirmClear] = useState(false);

  if (!settingsOpen) return null;

  const handleClearHistory = () => {
    clearChatHistory();
    setConfirmClear(false);
    setSettingsOpen(false);
  };

  const themes: { value: ThemeType; label: string; icon: React.ReactNode }[] = [
    { value: 'light', label: 'Light', icon: <Sun className="h-[18px] w-[18px]" /> },
    { value: 'dark', label: 'Dark', icon: <Moon className="h-[18px] w-[18px]" /> },
    { value: 'system', label: 'System', icon: <Laptop className="h-[18px] w-[18px]" /> }
  ];

  const Label: React.FC<{ children: React.ReactNode; index: string; danger?: boolean }> = ({ children, index, danger }) => (
    <h4 className={`flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] ${danger ? 'text-rose-500' : 'text-subtle'}`}>
      <span className={danger ? 'text-rose-500' : 'text-accent'}>{index}</span>
      {children}
      <span className="h-px flex-1 bg-line" />
    </h4>
  );

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      {/* Backdrop */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="fixed inset-0 bg-black/50"
        onClick={() => {
          setSettingsOpen(false);
          setConfirmClear(false);
        }}
      />

      {/* Modal Card */}
      <motion.div
        initial={{ opacity: 0, y: 24, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10 flex max-h-[90vh] w-full max-w-md flex-col overflow-hidden rounded-3xl border border-line-strong bg-surface shadow-2xl"
      >
        <div
          className="pointer-events-none absolute -right-20 -top-20 h-56 w-56 rounded-full opacity-30 blur-3xl"
          style={{ background: 'radial-gradient(circle, var(--accent), transparent 70%)' }}
        />

        {/* Header */}
        <div className="relative flex shrink-0 items-center justify-between px-6 pb-2 pt-6">
          <h3 className="font-display text-3xl leading-none text-fg">
            Settings
          </h3>
          <button
            onClick={() => {
              setSettingsOpen(false);
              setConfirmClear(false);
            }}
            className="rounded-full p-2 text-subtle transition-all hover:rotate-90 hover:bg-surface-2 hover:text-fg cursor-pointer"
          >
            <X className="h-[18px] w-[18px]" />
          </button>
        </div>

        {/* Content */}
        <div className="relative space-y-7 overflow-y-auto px-6 pb-6 pt-4 scrollbar-thin">
          {/* Section: Profile info */}
          <div className="space-y-3">
            <Label index="01">User Profile</Label>
            <div className="divide-y divide-line rounded-2xl border border-line bg-bg/50">
              <div className="flex items-center gap-3 p-3.5">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-fg text-bg">
                  <User className="h-[18px] w-[18px]" />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="font-mono text-[10px] uppercase tracking-wider text-subtle">Full Name</div>
                  <div className="truncate text-sm font-semibold text-fg">Vinay Srinivas Ippakayala</div>
                </div>
              </div>
              <div className="flex items-center gap-3 p-3.5">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent text-white">
                  <Mail className="h-[18px] w-[18px]" />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="font-mono text-[10px] uppercase tracking-wider text-subtle">Email Address</div>
                  <div className="truncate text-sm font-semibold text-fg">vinayippakayala01@gmail.com</div>
                </div>
              </div>
            </div>
          </div>

          {/* Section: Theme Selection */}
          <div className="space-y-3">
            <Label index="02">Interface Theme</Label>
            <div className="grid grid-cols-3 gap-1 rounded-2xl border border-line bg-bg/50 p-1">
              {themes.map((t) => {
                const isSelected = theme === t.value;
                return (
                  <button
                    key={t.value}
                    onClick={() => setTheme(t.value)}
                    className={`relative flex flex-col items-center justify-center gap-1.5 rounded-xl px-2 py-3 text-xs font-medium transition-colors cursor-pointer
                      ${isSelected ? 'text-fg' : 'text-muted hover:text-fg'}`}
                  >
                    {isSelected && (
                      <motion.span
                        layoutId="theme-pill"
                        className="absolute inset-0 rounded-xl border border-line-strong bg-surface shadow-sm"
                        transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      />
                    )}
                    <span className={`relative ${isSelected ? 'text-accent' : ''}`}>{t.icon}</span>
                    <span className="relative">{t.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Section: Danger Zone / History management */}
          <div className="space-y-3">
            <Label index="03" danger>Danger Zone</Label>
            <div className="rounded-2xl border border-rose-500/25 bg-rose-500/[0.04] p-4">
              {!confirmClear ? (
                <div className="flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-center">
                  <div className="space-y-1">
                    <div className="text-sm font-semibold text-fg">Clear Conversations</div>
                    <p className="text-xs leading-relaxed text-muted">
                      Permanently delete all chat histories in this browser session. This cannot be undone.
                    </p>
                  </div>
                  <button
                    onClick={() => setConfirmClear(true)}
                    className="flex shrink-0 items-center gap-1.5 rounded-full bg-rose-600 px-4 py-2 text-xs font-semibold text-white shadow-sm transition-colors hover:bg-rose-700 cursor-pointer"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                    <span>Clear All</span>
                  </button>
                </div>
              ) : (
                <div className="space-y-3 animate-fade-in">
                  <div className="flex items-start gap-2.5 text-rose-500">
                    <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0" />
                    <div className="space-y-1">
                      <div className="text-sm font-semibold">Are you absolutely sure?</div>
                      <p className="text-xs leading-relaxed text-muted">
                        This action will wipe out all conversations stored in your current session context.
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center justify-end gap-2">
                    <button
                      onClick={() => setConfirmClear(false)}
                      className="rounded-full border border-line-strong px-4 py-1.5 text-xs font-medium text-muted transition-all hover:text-fg cursor-pointer"
                    >
                      Cancel
                    </button>
                    <button
                      onClick={handleClearHistory}
                      className="rounded-full bg-rose-600 px-4 py-1.5 text-xs font-semibold text-white shadow-sm transition-all hover:bg-rose-700 cursor-pointer"
                    >
                      Yes, Clear All
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};
