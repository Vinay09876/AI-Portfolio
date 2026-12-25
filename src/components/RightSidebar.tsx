'use client';

import React from 'react';
import { useApp } from '../context/AppContext';
import { RingAvatar } from './ui';
import {
    X,
    PanelRightClose,
    PanelRightOpen,
    MapPin,
    Mail,
    Github,
    Linkedin,
    Twitter,
    Instagram,
    ExternalLink,
    Award,
    ArrowUpRight
} from 'lucide-react';

const Tip: React.FC<{ children: React.ReactNode; className?: string }> = ({ children, className = '' }) => (
    <span className={`pointer-events-none absolute right-full z-50 mr-3 whitespace-nowrap rounded-md bg-fg px-2.5 py-1 font-mono text-[11px] text-bg opacity-0 shadow-lg transition-all duration-200 translate-x-1 group-hover:translate-x-0 group-hover:opacity-100 ${className}`}>
        {children}
    </span>
);

export const RightSidebar: React.FC = () => {
    const {
        rightSidebarExpanded,
        setRightSidebarExpanded,
        mobileRightSidebarOpen,
        setMobileRightSidebarOpen,
        portfolio
    } = useApp();

    const { profile, skills } = portfolio;

    // Render social icon based on platform
    const getSocialIcon = (platform: string) => {
        switch (platform.toLowerCase()) {
            case 'github':
                return <Github className="h-4 w-4" />;
            case 'linkedin':
                return <Linkedin className="h-4 w-4" />;
            case 'twitter':
                return <Twitter className="h-4 w-4" />;
            case 'instagram':
                return <Instagram className="h-4 w-4" />;
            default:
                return <ExternalLink className="h-4 w-4" />;
        }
    };

    const rightSidebarWidthClass = rightSidebarExpanded ? 'w-[300px]' : 'w-[76px]';

    // Highlight key skills for the compact/expanded views
    const topSkills = skills.flatMap(cat => cat.items).slice(0, 6);
    const expanded = rightSidebarExpanded || mobileRightSidebarOpen;

    const SectionLabel: React.FC<{ children: React.ReactNode; index: string }> = ({ children, index }) => (
        <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-subtle">
            <span className="text-accent">{index}</span>
            {children}
            <span className="h-px flex-1 bg-line" />
        </div>
    );

    return (
        <>
            {/* Right Sidebar Backdrop for Mobile */}
            {mobileRightSidebarOpen && (
                <div
                    className="fixed inset-0 z-40 bg-black/40 transition-opacity duration-300 lg:hidden animate-fade-in"
                    onClick={() => setMobileRightSidebarOpen(false)}
                    id="mobile-right-sidebar-backdrop"
                />
            )}

            {/* Right Sidebar Aside */}
            <aside
                id="app-right-sidebar"
                className={`fixed inset-y-0 right-0 z-50 flex flex-col border-l border-line bg-surface transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]
          lg:static lg:bg-surface/85 ${rightSidebarWidthClass}
          ${mobileRightSidebarOpen ? 'translate-x-0 w-[300px]' : 'translate-x-full lg:translate-x-0'}
          ${!mobileRightSidebarOpen && !rightSidebarExpanded ? 'md:w-[76px]' : 'md:w-[300px] lg:static'}
        `}
            >
                {/* Header Section */}
                <div className={`flex min-h-[68px] shrink-0 items-center px-4 ${expanded ? 'justify-between' : 'justify-center'}`}>
                    {/* Collapse Button for Desktop / Tablet */}
                    <button
                        onClick={() => setRightSidebarExpanded(!rightSidebarExpanded)}
                        id="right-sidebar-toggle-btn"
                        className="hidden md:flex items-center justify-center rounded-lg p-1.5 text-subtle transition-colors hover:bg-surface-2 hover:text-fg cursor-pointer"
                        title={rightSidebarExpanded ? "Collapse Profile" : "Expand Profile"}
                    >
                        {rightSidebarExpanded ? <PanelRightClose className="h-4 w-4" /> : <PanelRightOpen className="h-4 w-4" />}
                    </button>

                    {expanded && (
                        <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-subtle">
                            Profile Summary
                        </span>
                    )}

                    {/* Close Button for Mobile Drawer */}
                    <button
                        onClick={() => setMobileRightSidebarOpen(false)}
                        id="right-sidebar-close-mobile-btn"
                        className="lg:hidden flex md:hidden items-center justify-center rounded-lg p-1.5 text-subtle transition-colors hover:bg-surface-2 hover:text-fg"
                    >
                        <X className="h-5 w-5" />
                    </button>
                </div>

                {/* Scrollable Content Container */}
                <div className={`flex-1 scrollbar-thin ${expanded ? 'overflow-y-auto' : 'overflow-visible'}`}>
                    {expanded ? (
                        /* EXPANDED PROFILE VIEW */
                        <div
                            className="animate-fade-in space-y-7 px-5 pb-8 pt-2"
                        >
                            {/* Profile Avatar & Intro */}
                            <div className="relative overflow-hidden rounded-3xl border border-line bg-bg/60 p-5 text-center">
                                <div
                                    className="pointer-events-none absolute -top-16 left-1/2 h-40 w-40 -translate-x-1/2 rounded-full opacity-50 blur-3xl"
                                    style={{ background: 'radial-gradient(circle, var(--accent), transparent 70%)' }}
                                />
                                <RingAvatar src={profile?.avatar_url} alt={profile?.name} size={92} className="mx-auto" priority />
                                <h3 className="relative mt-4 font-display text-[28px] leading-none text-fg">
                                    {profile?.name}
                                </h3>
                                <p className="relative mt-2 text-[13px] leading-snug text-muted">
                                    {profile?.title}
                                </p>
                            </div>

                            {/* Bio Statement */}
                            <div className="space-y-3">
                                <SectionLabel index="01">About Me</SectionLabel>
                                <p className="text-[13px] leading-relaxed text-muted">
                                    {profile?.bio}
                                </p>
                            </div>

                            {/* Quick Contacts */}
                            <div className="space-y-2">
                                <div className="flex items-center gap-3 rounded-xl border border-line bg-bg/40 px-3 py-2.5 text-[13px] text-fg">
                                    <MapPin className="h-4 w-4 shrink-0 text-accent" />
                                    <span className="truncate">{profile?.location}</span>
                                </div>
                                <a
                                    href={`mailto:${profile?.email ?? ''}`}
                                    className="group flex items-center gap-3 rounded-xl border border-line bg-bg/40 px-3 py-2.5 text-[13px] text-fg transition-colors hover:border-accent/50"
                                >
                                    <Mail className="h-4 w-4 shrink-0 text-accent" />
                                    <span className="flex-1 truncate">{profile?.email}</span>
                                    <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-subtle transition-all group-hover:text-accent group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                                </a>
                            </div>

                            {/* Highlight Core Skills */}
                            <div className="space-y-3">
                                <SectionLabel index="02">Featured Skills</SectionLabel>
                                <div className="flex flex-wrap gap-1.5">
                                    {topSkills.map((skill, index) => (
                                        <span
                                            key={index}
                                            className="rounded-full border border-line bg-bg/50 px-2.5 py-1 font-mono text-[10.5px] text-muted transition-colors hover:border-accent hover:text-fg"
                                        >
                                            {skill}
                                        </span>
                                    ))}
                                </div>
                            </div>

                            {/* Social Networking Links */}
                            <div className="space-y-3">
                                <SectionLabel index="03">Social Presence</SectionLabel>
                                <div className="flex flex-wrap items-center gap-2">
                                    {(profile?.social_links ?? []).map((link, index) => (
                                        <a
                                            key={index}
                                            href={link.url}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="flex h-10 w-10 items-center justify-center rounded-xl border border-line bg-bg/50 text-muted transition-all duration-300 hover:-translate-y-1 hover:border-fg hover:bg-fg hover:text-bg"
                                            title={link.platform}
                                        >
                                            {getSocialIcon(link.platform)}
                                        </a>
                                    ))}
                                </div>
                            </div>
                        </div>
                    ) : (
                        /* COLLAPSED/ICON RAIL VIEW */
                        <div className="flex flex-col items-center gap-5 py-4">
                            {/* Mini Avatar */}
                            <RingAvatar src={profile?.avatar_url} alt={profile?.name} size={40} />

                            {/* Vertical Divider */}
                            <div className="h-px w-6 bg-line-strong" />

                            {/* Location Mini */}
                            <div className="group relative flex justify-center">
                                <MapPin className="h-4 w-4 cursor-pointer text-subtle transition-colors hover:text-accent" />
                                <Tip>{profile?.location}</Tip>
                            </div>

                            {/* Mail Mini */}
                            <div className="group relative flex justify-center">
                                <Mail className="h-4 w-4 cursor-pointer text-subtle transition-colors hover:text-accent" />
                                <Tip>{profile?.email}</Tip>
                            </div>

                            {/* Top Skill Indicator */}
                            <div className="group relative flex justify-center">
                                <Award className="h-4 w-4 cursor-pointer text-subtle transition-colors hover:text-accent" />
                                <div className="pointer-events-none absolute right-full z-50 mr-3 w-44 space-y-1 rounded-lg bg-fg px-3 py-2 font-mono text-[10.5px] text-bg opacity-0 shadow-lg transition-opacity group-hover:opacity-100">
                                    <span className="mb-1 block border-b border-bg/20 pb-1 uppercase tracking-wider">Top Skills</span>
                                    {topSkills.map((s, idx) => (
                                        <div key={idx} className="truncate">› {s}</div>
                                    ))}
                                </div>
                            </div>

                            {/* Vertical Divider */}
                            <div className="h-px w-6 bg-line-strong" />

                            {/* Social Stack */}
                            <div className="flex flex-col gap-3.5">
                                {(profile?.social_links ?? []).map((link, index) => (
                                    <div key={index} className="group relative flex justify-center">
                                        <a
                                            href={link.url}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="text-subtle transition-colors hover:text-accent"
                                        >
                                            {getSocialIcon(link.platform)}
                                        </a>
                                        <Tip>{link.platform}</Tip>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}
                </div>
            </aside>
        </>
    );
};
