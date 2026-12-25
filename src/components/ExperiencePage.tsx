'use client';

import React from 'react';
import { useApp } from '../context/AppContext';
import { PageHeader, PageShell, SpotlightCard, Chip } from './ui';

export const ExperiencePage: React.FC = () => {
    const { portfolio } = useApp();
    const { experience } = portfolio;

    // Format date string from YYYY-MM to elegant string
    const formatDate = (dateStr: string) => {
        if (dateStr.toLowerCase() === 'present') return 'Present';
        const [year, month] = dateStr.split('-');
        const months = [
            'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
            'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'
        ];
        const monthIndex = parseInt(month, 10) - 1;
        return `${months[monthIndex]} ${year}`;
    };

    return (
        <PageShell className="max-w-5xl">
            <div className="space-y-16">
                {/* Page Header */}
                <PageHeader
                    eyebrow="Career Path"
                    title={<>Professional <em className="text-gradient pr-2">experience</em></>}
                    description="A comprehensive look at my professional engineering roles, leadership responsibilities, and architectural milestones in full-stack engineering and product intelligence."
                />

                {/* Timeline Layout */}
                <div className="relative">
                    {/* Animated rail */}
                    <div
                        className="animate-draw-y absolute bottom-0 left-[7px] top-2 w-px origin-top md:left-[183px]"
                        style={{ background: 'linear-gradient(to bottom, var(--accent), var(--line-strong) 30%, var(--line) 100%)' }}
                    />

                    <div className="space-y-12">
                        {experience.map((exp, index) => {
                            const isLatest = index === 0;
                            const isPresent = exp.end_date.toLowerCase() === 'present';
                            const startYear = exp.start_date.split('-')[0];
                            return (
                                <div
                                    key={exp.id}
                                    style={{ animationDelay: `${0.05 + index * 0.05}s` }}
                                    className="animate-rise group relative grid grid-cols-1 gap-4 pl-9 md:grid-cols-[160px_1fr] md:gap-12 md:pl-0"
                                >
                                    {/* Date column */}
                                    <div className="md:pt-5 md:text-right">
                                        <div className="font-display text-5xl leading-none text-fg/90 transition-colors group-hover:text-accent">
                                            {startYear}
                                        </div>
                                        <div className="mt-2 font-mono text-[11px] uppercase tracking-[0.14em] text-subtle">
                                            <span>{formatDate(exp.start_date)}</span>
                                            <span className="mx-1">—</span>
                                            <span className={isPresent ? 'text-accent' : ''}>
                                                {formatDate(exp.end_date)}
                                            </span>
                                        </div>
                                    </div>

                                    {/* Timeline Dot Anchor */}
                                    <div className="absolute left-0 top-2 md:left-[176px] md:top-7">
                                        <span className={`relative flex h-[15px] w-[15px] items-center justify-center rounded-full border-2 bg-bg transition-colors duration-300
                                            ${isLatest ? 'border-accent' : 'border-line-strong group-hover:border-accent'}`}
                                        >
                                            {isLatest && <span className="absolute inset-0 rounded-full bg-accent animate-ping-soft" />}
                                            <span className={`h-[5px] w-[5px] rounded-full ${isLatest ? 'bg-accent' : 'bg-subtle group-hover:bg-accent'}`} />
                                        </span>
                                    </div>

                                    {/* Experience Card */}
                                    <SpotlightCard className="overflow-hidden rounded-3xl border border-line bg-surface/70 p-6 transition-all duration-500 hover:border-line-strong hover:shadow-[0_30px_60px_-30px_rgba(0,0,0,0.35)] sm:p-7">
                                        <div className="relative z-10 space-y-5">
                                            {/* Card Title Row */}
                                            <div className="flex flex-wrap items-start justify-between gap-3">
                                                <div>
                                                    <h3 className="font-display text-[32px] leading-[1.05] text-fg">
                                                        {exp.role}
                                                    </h3>
                                                    <span className="mt-1 block text-[15px] font-medium text-muted">
                                                        @ {exp.company}
                                                    </span>
                                                </div>
                                                {isPresent && (
                                                    <span className="flex items-center gap-1.5 rounded-full border border-accent/40 bg-accent/10 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.16em] text-accent-ink">
                                                        <span className="h-1.5 w-1.5 rounded-full bg-accent animate-pulse" />
                                                        Current
                                                    </span>
                                                )}
                                            </div>

                                            {/* Impact Description */}
                                            <p className="text-[14.5px] leading-relaxed text-fg/75">{exp.description}</p>

                                            {/* Core Technologies Tagging */}
                                            <div className="space-y-2.5 border-t border-line pt-4">
                                                <span className="block font-mono text-[10px] uppercase tracking-[0.2em] text-subtle">Technologies Employed</span>
                                                <div className="flex flex-wrap gap-1.5">
                                                    {exp.tech_stack.map((tech) => (
                                                        <Chip key={tech}>{tech}</Chip>
                                                    ))}
                                                </div>
                                            </div>
                                        </div>
                                    </SpotlightCard>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </div>
        </PageShell>
    );
};
