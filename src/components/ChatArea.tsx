'use client';

import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useApp } from '../context/AppContext';
import { Markdown } from './Markdown';
import { LogoMark } from './Logo';
import { SpotlightCard } from './ui';
import {
  Menu,
  Sun,
  Moon,
  ArrowUp,
  ArrowUpRight,
  Loader2,
  Sparkles,
  Briefcase,
  Terminal,
  Mail,
  FileDown,
  User,
  Copy,
  Pencil,
  Check
} from 'lucide-react';

function isLongMessage(content: string): boolean {
  return content.length > 180 || content.split('\n').length > 3;
}

/** Animated hero orb behind the logo mark. */
const HeroOrb: React.FC = () => (
  <div className="relative mx-auto h-32 w-32 will-change-transform animate-float">
    <div
      className="absolute -inset-16 rounded-full opacity-80"
      style={{ background: 'radial-gradient(closest-side, color-mix(in oklab, var(--accent) 45%, transparent), color-mix(in oklab, var(--violet) 18%, transparent) 60%, transparent)' }}
    />
    <div className="absolute inset-0 rounded-full border border-line-strong animate-spin-slower">
      <span className="absolute -top-1 left-1/2 h-2 w-2 -translate-x-1/2 rounded-full bg-accent shadow-[0_0_12px_var(--accent)]" />
    </div>
    <div className="absolute inset-3 rounded-full border border-dashed border-line-strong animate-spin-slow [animation-direction:reverse]" />
    <div className="absolute inset-6 flex items-center justify-center rounded-full bg-surface shadow-2xl">
      <LogoMark size={44} />
    </div>
  </div>
);

export const ChatArea: React.FC = () => {
  const {
    chats,
    activeChatId,
    sendMessage,
    editMessage,
    isGenerating,
    setMobileSidebarOpen,
    theme,
    setTheme,
    createNewChat,
    mobileRightSidebarOpen,
    setMobileRightSidebarOpen,
    portfolio
  } = useApp();

  const [input, setInput] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const [expandedMessages, setExpandedMessages] = useState<Set<string>>(new Set());
  const [copiedMessageId, setCopiedMessageId] = useState<string | null>(null);

  const [editingMessageId, setEditingMessageId] = useState<string | null>(null);
  const [editingContent, setEditingContent] = useState('');

  const handleStartEdit = (messageId: string, content: string) => {
    setEditingMessageId(messageId);
    setEditingContent(content);
  };

  const handleCancelEdit = () => {
    setEditingMessageId(null);
    setEditingContent('');
  };

  const handleSaveEdit = async (chatId: string) => {
    if (!editingContent.trim() || !editingMessageId) return;
    const messageId = editingMessageId;
    setEditingMessageId(null);
    await editMessage(chatId, messageId, editingContent);
  };

  const toggleMessageExpanded = (id: string) => {
    setExpandedMessages((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  };

  const handleCopy = async (content: string, messageId: string) => {
    try {
      await navigator.clipboard.writeText(content);
      setCopiedMessageId(messageId);
      setTimeout(() => setCopiedMessageId(null), 1500);
    } catch (err) {
      console.error(err);
    }
  };

  // Retrieve active chat object
  const activeChat = chats.find((c) => c.id === activeChatId) || null;

  // Scroll to bottom on new messages
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [activeChat?.messages?.length, isGenerating]);

  // Handle auto-resizing textarea
  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
      textareaRef.current.style.height = `${Math.min(textareaRef.current.scrollHeight, 180)}px`;
    }
  }, [input]);

  const handleSend = async () => {
    if (!input.trim() || isGenerating) return;

    const text = input;
    setInput('');

    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
    }

    if (!activeChat) {
      // Create new chat and send message
      createNewChat(text);
    } else {
      sendMessage(activeChat.id, text);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const handleSuggestionClick = (prompt: string) => {
    if (isGenerating) return;

    if (!activeChat) {
      createNewChat(prompt);
    } else {
      sendMessage(activeChat.id, prompt);
    }
  };

  const toggleTheme = () => {
    setTheme(theme === 'dark' ? 'light' : 'dark');
  };

  // Starter prompts with icons
  const starterPrompts = [
    {
      text: "What projects have you worked on?",
      label: "Show projects",
      icon: <Sparkles className="h-4 w-4" />
    },
    {
      text: "Tell me about your professional experience.",
      label: "Work history",
      icon: <Briefcase className="h-4 w-4" />
    },
    {
      text: "What are your technical skills?",
      label: "Tech stack",
      icon: <Terminal className="h-4 w-4" />
    },
    {
      text: "How can I contact you?",
      label: "Contact details",
      icon: <Mail className="h-4 w-4" />
    }
  ];

  const marqueeSkills = portfolio.skills.flatMap((cat) => cat.items);
  const isEmpty = !activeChat || activeChat.messages.length === 0;

  return (
    <div className="relative flex h-full flex-1 flex-col overflow-hidden">

      {/* Header Bar */}
      <header className="glass z-30 flex h-16 shrink-0 select-none items-center justify-between border-b border-line px-4 sm:px-6">
        <div className="flex min-w-0 items-center gap-3">
          {/* Hamburger menu for Mobile/Tablet */}
          <button
            onClick={() => setMobileSidebarOpen(true)}
            id="mobile-menu-btn"
            className="lg:hidden rounded-lg p-2 text-muted transition-colors hover:bg-surface-2 hover:text-fg cursor-pointer"
            title="Open sidebar"
          >
            <Menu className="h-5 w-5" />
          </button>

          <div className="flex min-w-0 flex-col">
            <AnimatePresence mode="wait">
              <motion.p
                key={activeChat ? activeChat.title : 'new'}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.25 }}
                className="truncate text-[15px] font-semibold text-fg"
              >
                {activeChat ? activeChat.title : "New Conversation"}
              </motion.p>
            </AnimatePresence>
            <div className="flex items-center gap-1.5">
              <span className="relative flex h-1.5 w-1.5">
                <span className="absolute inset-0 rounded-full bg-accent animate-ping-soft" />
                <span className="relative h-1.5 w-1.5 rounded-full bg-accent" />
              </span>
              <span className="truncate font-mono text-[10px] uppercase tracking-[0.16em] text-subtle">
                Vinay Ippakayala's AI Agent
              </span>
            </div>
          </div>
        </div>

        {/* Header Actions */}
        <div className="flex shrink-0 items-center gap-1.5">
          {/* Resume Download Button */}
          <a
            href="/resume.pdf"
            download="Vinay_Ippakayala_Resume.pdf"
            id="header-resume-download-btn"
            className="group flex shrink-0 items-center gap-1.5 rounded-full border border-line-strong px-3.5 py-1.5 text-[13px] font-medium text-fg transition-all hover:border-accent hover:bg-accent hover:text-white cursor-pointer"
            title="Download Resume"
          >
            <FileDown className="h-4 w-4 shrink-0 transition-transform group-hover:translate-y-0.5" />
            <span className="hidden whitespace-nowrap sm:inline">Resume</span>
          </a>

          {/* Theme Toggle Button */}
          <button
            onClick={toggleTheme}
            id="header-theme-toggle-btn"
            className="relative flex h-9 w-9 items-center justify-center overflow-hidden rounded-full text-muted transition-colors hover:bg-surface-2 hover:text-fg cursor-pointer"
            title={theme === 'dark' ? "Switch to Light Mode" : "Switch to Dark Mode"}
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={theme === 'dark' ? 'sun' : 'moon'}
                initial={{ rotate: -90, opacity: 0, scale: 0.6 }}
                animate={{ rotate: 0, opacity: 1, scale: 1 }}
                exit={{ rotate: 90, opacity: 0, scale: 0.6 }}
                transition={{ duration: 0.25 }}
                className="flex"
              >
                {theme === 'dark' ? <Sun className="h-[18px] w-[18px]" /> : <Moon className="h-[18px] w-[18px]" />}
              </motion.span>
            </AnimatePresence>
          </button>
          {/* Right Sidebar Mobile Trigger */}
          <button
            onClick={() => setMobileRightSidebarOpen(!mobileRightSidebarOpen)}
            id="mobile-right-sidebar-toggle-btn"
            className="lg:hidden flex h-9 w-9 items-center justify-center rounded-full text-muted transition-colors hover:bg-surface-2 hover:text-fg cursor-pointer"
            title="View Profile Summary"
          >
            <User className="h-[18px] w-[18px]" />
          </button>
        </div>
      </header>

      {/* Message List Panel */}
      <div className="flex-1 overflow-y-auto overscroll-contain scrollbar-thin px-4 pb-40 pt-6 sm:px-6">
        {isEmpty ? (
          /* Empty Chat Area / Starter Prompts Page */
          <div className="mx-auto flex min-h-full max-w-3xl flex-col justify-center py-6">
            <div className="animate-pop">
              <HeroOrb />
            </div>

            <div className="mt-10 space-y-5 text-center">
              <h1 className="font-display text-[44px] leading-[0.95] tracking-tight text-fg sm:text-6xl md:text-7xl">
                {['Ask', 'anything', 'about'].map((word, i) => (
                  <span
                    key={word}
                    style={{ animationDelay: `${0.05 + i * 0.05}s` }}
                    className="mr-[0.22em] inline-block animate-rise"
                  >
                    {word}
                  </span>
                ))}
                <br />
                <em
                  style={{ animationDelay: '0.2s' }}
                  className="text-gradient inline-block pr-2 animate-rise"
                >
                  Vinay Ippakayala.
                </em>
              </h1>
              <p
                style={{ animationDelay: '0.28s' }}
                className="animate-rise mx-auto max-w-md text-[15px] leading-relaxed text-muted"
              >
                Hi, I'm Vinay's AI portfolio assistant — grounded directly in his real experience, projects and skills.
                <span className="mt-2 block font-mono text-[11px] uppercase tracking-[0.18em] text-subtle">
                  › pick a prompt or type below<span className="ml-0.5 inline-block h-3 w-[7px] translate-y-[1px] bg-accent animate-caret" />
                </span>
              </p>
            </div>

            {/* Prompt Cards Grid */}
            <div className="mt-10 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {starterPrompts.map((prompt, index) => (
                <div
                  key={index}
                  className="animate-rise"
                  style={{ animationDelay: `${0.32 + index * 0.05}s` }}
                >
                  <SpotlightCard
                    role="button"
                    tabIndex={0}
                    onClick={() => handleSuggestionClick(prompt.text)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        handleSuggestionClick(prompt.text);
                      }
                    }}
                    className="group flex h-full cursor-pointer items-start gap-4 overflow-hidden rounded-2xl border border-line bg-surface/70 p-4 text-left transition-all duration-300 hover:-translate-y-0.5 hover:border-line-strong hover:shadow-[0_20px_40px_-24px_rgba(0,0,0,0.35)]"
                  >
                    <div className="relative z-10 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-line bg-bg text-muted transition-all duration-300 group-hover:border-accent group-hover:bg-accent group-hover:text-white">
                      {prompt.icon}
                    </div>
                    <div className="relative z-10 min-w-0 flex-1 space-y-1">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[14px] font-semibold text-fg">{prompt.label}</span>
                        <span className="font-mono text-[10px] text-subtle">0{index + 1}</span>
                      </div>
                      <div className="line-clamp-1 text-[13px] text-muted">{prompt.text}</div>
                    </div>
                    <ArrowUpRight className="relative z-10 h-4 w-4 shrink-0 self-center text-subtle opacity-0 transition-all duration-300 -translate-x-1 translate-y-1 group-hover:translate-x-0 group-hover:translate-y-0 group-hover:text-accent group-hover:opacity-100" />
                  </SpotlightCard>
                </div>
              ))}
            </div>

            {/* Skills marquee */}
            {marqueeSkills.length > 0 && (
              <div
                style={{ animationDelay: '0.5s' }}
                className="animate-rise mask-fade-x mt-12 overflow-hidden"
              >
                <div className="flex w-max will-change-transform animate-marquee gap-8 hover:[animation-play-state:paused]">
                  {[...marqueeSkills, ...marqueeSkills].map((skill, i) => (
                    <span key={i} className="flex items-center gap-8 whitespace-nowrap font-display text-xl italic text-subtle">
                      {skill}
                      <span className="h-1 w-1 rounded-full bg-accent/60" />
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        ) : (
          /* Active Thread Feed */
          <div className="mx-auto max-w-3xl space-y-7">
            {activeChat.messages.map((msg) => {
              const isUser = msg.role === 'user';
              return (
                <div
                  key={msg.id}
                  className={`animate-rise group flex gap-3.5 ${isUser ? 'justify-end' : 'justify-start'}`}
                >
                  {/* Assistant Avatar */}
                  {!isUser && (
                    <div className="mt-0.5 select-none">
                      <LogoMark size={32} animated={false} />
                    </div>
                  )}

                  <div className={`flex max-w-[85%] flex-col ${isUser ? 'items-end' : 'items-start'}`}>
                    {!isUser && (
                      <span className="mb-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-subtle">
                        Vinay's Agent
                      </span>
                    )}
                    {editingMessageId === msg.id ? (
                      /* Inline Edit Mode */
                      <div className="conic-border conic-spin w-full min-w-[280px] rounded-2xl p-px">
                        <div className="space-y-2 rounded-[15px] bg-surface px-3.5 py-3">
                          <textarea
                            value={editingContent}
                            onChange={(e) => setEditingContent(e.target.value)}
                            onKeyDown={(e) => {
                              if (e.key === 'Enter' && !e.shiftKey) {
                                e.preventDefault();
                                handleSaveEdit(activeChat!.id);
                              }
                              if (e.key === 'Escape') handleCancelEdit();
                            }}
                            rows={3}
                            autoFocus
                            className="w-full resize-none border-0 bg-transparent text-[15px] text-fg outline-none"
                          />
                          <div className="flex items-center justify-end gap-2">
                            <button
                              onClick={handleCancelEdit}
                              className="rounded-full px-3.5 py-1.5 text-xs font-medium text-muted transition-colors hover:bg-surface-2 hover:text-fg cursor-pointer"
                            >
                              Cancel
                            </button>
                            <button
                              onClick={() => handleSaveEdit(activeChat!.id)}
                              disabled={!editingContent.trim()}
                              className="rounded-full bg-accent px-3.5 py-1.5 text-xs font-semibold text-white transition-opacity hover:opacity-90 disabled:opacity-40 cursor-pointer"
                            >
                              Save & Submit
                            </button>
                          </div>
                        </div>
                      </div>
                    ) : (
                      <>
                        {/* Message Bubble container */}
                        <div className={`text-[15px] leading-relaxed transition-all duration-300
                          ${isUser
                            ? 'rounded-[22px] rounded-br-md bg-fg px-4.5 py-3 text-bg shadow-[0_10px_30px_-15px_rgba(0,0,0,0.5)]'
                            : 'rounded-[22px] rounded-tl-md border border-line bg-surface/80 px-5 py-4 text-fg'
                          }`}
                        >
                          {isUser ? (
                            <>
                              <p
                                className={`whitespace-pre-wrap break-words ${isLongMessage(msg.content) && !expandedMessages.has(msg.id) ? 'line-clamp-3' : ''
                                  }`}
                              >
                                {msg.content}
                              </p>
                              {isLongMessage(msg.content) && (
                                <button
                                  onClick={() => toggleMessageExpanded(msg.id)}
                                  className="mt-1.5 font-mono text-[11px] uppercase tracking-wider text-accent underline-offset-4 hover:underline cursor-pointer"
                                >
                                  {expandedMessages.has(msg.id) ? 'Show less' : 'Show more'}
                                </button>
                              )}
                            </>
                          ) : (
                            <Markdown content={msg.content} />
                          )}
                        </div>

                        {/* Hover Action Row */}
                        <div className="mt-1.5 flex items-center gap-0.5 opacity-0 transition-opacity duration-150 group-hover:opacity-100">
                          <button
                            onClick={() => handleCopy(msg.content, msg.id)}
                            className="flex items-center gap-1 rounded-md px-1.5 py-1 font-mono text-[10px] uppercase tracking-wider text-subtle transition-colors hover:bg-surface-2 hover:text-fg cursor-pointer"
                            title="Copy"
                          >
                            {copiedMessageId === msg.id ? (
                              <Check className="h-3.5 w-3.5 text-accent" />
                            ) : (
                              <Copy className="h-3.5 w-3.5" />
                            )}
                          </button>
                          {isUser && (
                            <button
                              onClick={() => handleStartEdit(msg.id, msg.content)}
                              className="rounded-md px-1.5 py-1 text-subtle transition-colors hover:bg-surface-2 hover:text-fg cursor-pointer"
                              title="Edit and resend"
                            >
                              <Pencil className="h-3.5 w-3.5" />
                            </button>
                          )}
                        </div>
                      </>
                    )}
                  </div>
                </div>
              );
            })}

            {/* AI Generation/Thinking Bubble */}
            {isGenerating && (
              <div className="animate-rise flex justify-start gap-3.5">
                <div className="relative mt-0.5 select-none">
                  <span className="absolute -inset-1 rounded-[35%] animate-spin-slow" style={{ background: 'conic-gradient(var(--accent), transparent 60%)' }} />
                  <span className="relative block rounded-[30%] bg-bg p-[2px]">
                    <LogoMark size={28} animated={false} />
                  </span>
                </div>
                <div className="flex flex-col items-start">
                  <span className="mb-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-subtle">
                    Vinay's Agent
                  </span>
                  <div className="flex items-center gap-3 rounded-[22px] rounded-tl-md border border-line bg-surface/80 px-5 py-3.5">
                    <div className="flex items-center gap-1">
                      {[0, 1, 2].map((i) => (
                        <span
                          key={i}
                          className="h-1.5 w-1.5 rounded-full bg-accent animate-bounce"
                          style={{ animationDelay: `${i * 0.15 - 0.3}s` }}
                        />
                      ))}
                    </div>
                    <span className="text-shimmer font-mono text-[11px] uppercase tracking-[0.16em]">Thinking</span>
                  </div>
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>
        )}
      </div>

      {/* Floating Input Bar Panel */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 bg-gradient-to-t from-bg via-bg/85 to-transparent px-4 pb-4 pt-12 sm:px-6 sm:pb-6">
        <div className="pointer-events-auto mx-auto max-w-3xl">
          <div className="group/composer relative rounded-[22px] p-px">
            {/* Animated gradient border on focus */}
            <div className="conic-border absolute inset-0 rounded-[22px] opacity-0 transition-opacity duration-500 group-focus-within/composer:opacity-100 group-focus-within/composer:conic-spin" />
            <div className="absolute inset-0 rounded-[22px] border border-line-strong transition-opacity group-focus-within/composer:opacity-0" />
            <div className="relative flex items-end rounded-[21px] bg-surface px-4 py-3 shadow-[0_20px_50px_-20px_rgba(0,0,0,0.35)]">
              <textarea
                ref={textareaRef}
                rows={1}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Ask me about projects, skills, experience, or contact details..."
                disabled={isGenerating}
                className="max-h-[180px] flex-1 resize-none border-0 bg-transparent py-1.5 pr-12 text-[15px] text-fg outline-0 ring-0 placeholder:text-subtle focus:outline-none focus:ring-0"
              />

              <button
                onClick={handleSend}
                disabled={!input.trim() || isGenerating}
                id="chat-send-btn"
                className="absolute bottom-2.5 right-2.5 flex h-9 w-9 items-center justify-center rounded-[14px] bg-accent text-white shadow-[0_6px_20px_-6px_var(--accent)] transition-all duration-300 hover:scale-105 active:scale-95 disabled:bg-surface-2 disabled:text-subtle disabled:shadow-none disabled:hover:scale-100 cursor-pointer"
                title="Send Message"
              >
                {isGenerating ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <ArrowUp className="h-4 w-4" strokeWidth={2.5} />
                )}
              </button>
            </div>
          </div>
          <div className="mt-2 hidden items-center justify-center gap-3 font-mono text-[10px] uppercase tracking-[0.16em] text-subtle sm:flex">
            <span><kbd className="rounded border border-line bg-surface px-1 py-px">↵</kbd> send</span>
            <span className="h-1 w-1 rounded-full bg-line-strong" />
            <span><kbd className="rounded border border-line bg-surface px-1 py-px">⇧ ↵</kbd> new line</span>
          </div>
        </div>
      </div>
    </div>
  );
};
