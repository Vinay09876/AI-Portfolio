'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useApp } from '../context/AppContext';
import { GraduationCap, Briefcase } from 'lucide-react';
import { Eyebrow, PageShell, Reveal, RingAvatar, SpotlightCard, Chip } from './ui';

interface JourneyMilestone {
    sortKey: string;
    year: string;
    title: string;
    subtitle: string;
    description: string;
    icon: React.ReactNode;
    tags: string[];
}

const SectionTitle: React.FC<{ index: string; children: React.ReactNode }> = ({ index, children }) => (
    <div className="flex items-end gap-4 border-b border-line pb-4">
        <span className="font-mono text-[11px] tracking-[0.2em] text-accent">{index}</span>
        <h2 className="font-display text-4xl leading-none text-fg sm:text-5xl">{children}</h2>
    </div>
);

export const AboutPage: React.FC = () => {
    const { portfolio } = useApp();
    const { profile, skills, experience, education } = portfolio;
    const [activeMilestoneIndex, setActiveMilestoneIndex] = useState<number>(Number.MAX_SAFE_INTEGER);

    // Build the timeline from real education + experience rows, sorted chronologically (oldest first)
    const educationMilestones: JourneyMilestone[] = education.map((ed) => ({
        sortKey: ed.end_date,
        year: ed.end_date,
        title: ed.degree,
        subtitle: ed.institution,
        description: `Completed with a result of ${ed.result}.`,
        icon: <GraduationCap className="h-4 w-4" />,
        tags: []
    }));

    const experienceMilestones: JourneyMilestone[] = experience.map((exp) => ({
        sortKey: exp.start_date,
        year: exp.end_date.toLowerCase() === 'present' ? `${exp.start_date} – Present` : `${exp.start_date} – ${exp.end_date}`,
        title: exp.role,
        subtitle: exp.company,
        description: exp.description,
        icon: <Briefcase className="h-4 w-4" />,
        tags: exp.tech_stack
    }));

    const journeyTimeline = [...educationMilestones, ...experienceMilestones].sort((a, b) =>
        a.sortKey.localeCompare(b.sortKey)
    );

    // Default to the most recent milestone once real data has loaded; clamp so an empty/loading array can't crash the page
    const effectiveIndex = journeyTimeline.length > 0
        ? Math.min(activeMilestoneIndex, journeyTimeline.length - 1)
        : 0;

    const stats = [
        { label: 'Based in', value: profile?.location },
        { label: 'Experience', value: '4+ Years' },
        { label: 'Specialty', value: 'React.js + Next.js', accent: true },
    ];

    return (
        <PageShell className="max-w-6xl">
            <div className="space-y-20">

                {/* Intro Banner Section */}
                <div className="grid grid-cols-1 items-center gap-10 md:grid-cols-[1fr_320px]">
                    <div className="space-y-6">
                        <Reveal>
                            <Eyebrow>The Person Behind The Code</Eyebrow>
                        </Reveal>
                        <Reveal delay={0.06}>
                            <h1 className="font-display text-6xl leading-[0.92] tracking-tight text-fg sm:text-7xl md:text-8xl">
                                Hello, I'm<br />
                                <em className="text-gradient pr-3">Vinay.</em>
                            </h1>
                        </Reveal>
                        <Reveal delay={0.14}>
                            <p className="max-w-2xl text-[16px] leading-relaxed text-muted">{profile?.bio}</p>
                        </Reveal>
                    </div>

                    {/* Profile Quick Stats Card */}
                    <Reveal delay={0.2}>
                        <div className="relative overflow-hidden rounded-[28px] border border-line bg-surface/70 p-6">
                            <div
                                className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full opacity-40 blur-3xl"
                                style={{ background: 'radial-gradient(circle, var(--accent), transparent 70%)' }}
                            />
                            <div className="relative flex items-center gap-4">
                                <RingAvatar src={profile?.avatar_url} alt={profile?.name} size={76} />
                                <div className="min-w-0">
                                    <h3 className="font-display text-2xl leading-tight text-fg">{profile?.name}</h3>
                                    <p className="mt-1 text-[13px] leading-snug text-muted">{profile?.title}</p>
                                </div>
                            </div>

                            <dl className="relative mt-6 divide-y divide-line border-t border-line">
                                {stats.map((s) => (
                                    <div key={s.label} className="flex items-center justify-between gap-4 py-3">
                                        <dt className="font-mono text-[10px] uppercase tracking-[0.18em] text-subtle">{s.label}</dt>
                                        <dd className={`text-right text-[13px] font-semibold ${s.accent ? 'text-accent-ink' : 'text-fg'}`}>{s.value}</dd>
                                    </div>
                                ))}
                            </dl>
                        </div>
                    </Reveal>
                </div>

                {/* Skills Bento Grid Category Lists */}
                <section className="space-y-8">
                    <Reveal>
                        <SectionTitle index="01">Technical <em>skill matrix</em></SectionTitle>
                    </Reveal>
                    <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                        {skills.map((category, i) => (
                            <div
                                key={category.id}
                                className="animate-rise"
                                style={{ animationDelay: `${0.05 + i * 0.04}s` }}
                            >
                                <SpotlightCard className="group h-full overflow-hidden rounded-3xl border border-line bg-surface/70 p-6 transition-all duration-500 hover:-translate-y-1 hover:border-line-strong">
                                    <div className="relative z-10 space-y-5">
                                        <div className="flex items-start justify-between gap-3">
                                            <span className="font-display text-2xl leading-tight text-fg">
                                                {category.category}
                                            </span>
                                            <span className="font-mono text-[10px] text-subtle transition-colors group-hover:text-accent">
                                                {String(i + 1).padStart(2, '0')}/{String(skills.length).padStart(2, '0')}
                                            </span>
                                        </div>
                                        <div className="flex flex-wrap gap-1.5">
                                            {category.items.map((skill, idx) => (
                                                <Chip key={idx}>{skill}</Chip>
                                            ))}
                                        </div>
                                    </div>
                                </SpotlightCard>
                            </div>
                        ))}
                    </div>
                </section>

                {/* Interactive Timeline of My Journey */}
                <section className="space-y-8">
                    <Reveal>
                        <SectionTitle index="02">Timeline of my <em>journey</em></SectionTitle>
                    </Reveal>
                    <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-subtle">
                        › Click on any milestone to travel through different eras of my engineering evolution.
                    </p>

                    {journeyTimeline.length === 0 ? (
                        <p className="py-6 font-display text-2xl italic text-subtle">Loading timeline...</p>
                    ) : (
                    <div className="grid grid-cols-1 items-stretch gap-6 md:grid-cols-12">
                        {/* Left Column: Interactive Milestone Selectors */}
                        <div className="relative flex flex-col gap-1 md:col-span-5">
                            <span className="absolute bottom-6 left-[27px] top-6 w-px bg-line" />
                            {journeyTimeline.map((item, index) => {
                                const isActive = effectiveIndex === index;
                                return (
                                    <button
                                        key={index}
                                        onClick={() => setActiveMilestoneIndex(index)}
                                        className={`group relative flex w-full items-center gap-4 rounded-2xl p-3 text-left transition-colors duration-300 cursor-pointer
                                            ${isActive ? 'text-fg' : 'text-muted hover:text-fg'}`}
                                    >
                                        {isActive && (
                                            <motion.span
                                                layoutId="milestone-active"
                                                className="absolute inset-0 rounded-2xl border border-line-strong bg-surface shadow-[0_10px_30px_-18px_rgba(0,0,0,0.4)]"
                                                transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                                            />
                                        )}
                                        <div className={`relative flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-all duration-300
                                            ${isActive
                                                ? 'border-accent bg-accent text-white shadow-[0_0_0_4px_color-mix(in_oklab,var(--accent)_18%,transparent)]'
                                                : 'border-line-strong bg-bg text-subtle group-hover:border-accent group-hover:text-accent'
                                            }`}
                                        >
                                            {item.icon}
                                        </div>
                                        <div className="relative min-w-0">
                                            <div className={`font-mono text-[10px] uppercase tracking-[0.16em] transition-colors ${isActive ? 'text-accent-ink' : 'text-subtle'}`}>
                                                {item.year}
                                            </div>
                                            <div className="truncate text-[14px] font-semibold">{item.title}</div>
                                        </div>
                                    </button>
                                );
                            })}
                        </div>

                        {/* Right Column: Display Details of Active Milestone */}
                        <div className="relative overflow-hidden rounded-[28px] border border-line bg-surface/70 p-6 sm:p-8 md:col-span-7">
                            <div
                                className="pointer-events-none absolute -bottom-24 -right-24 h-64 w-64 rounded-full opacity-30 blur-3xl"
                                style={{ background: 'radial-gradient(circle, var(--violet), transparent 70%)' }}
                            />
                            <AnimatePresence mode="wait">
                                <motion.div
                                    key={effectiveIndex}
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: -6 }}
                                    transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                                    className="relative space-y-5"
                                >
                                    <div className="space-y-2">
                                        <span className="block font-mono text-[11px] uppercase tracking-[0.2em] text-accent-ink">
                                            {journeyTimeline[effectiveIndex].year}
                                        </span>
                                        <h3 className="font-display text-4xl leading-[1.05] text-fg">
                                            {journeyTimeline[effectiveIndex].title}
                                        </h3>
                                        <p className="text-[15px] font-medium text-muted">
                                            {journeyTimeline[effectiveIndex].subtitle}
                                        </p>
                                    </div>

                                    <blockquote className="relative border-l-2 border-accent pl-5 font-display text-xl italic leading-relaxed text-fg/80">
                                        {journeyTimeline[effectiveIndex].description}
                                    </blockquote>

                                    {journeyTimeline[effectiveIndex].tags.length > 0 && (
                                        <div className="space-y-2.5 border-t border-line pt-5">
                                            <span className="block font-mono text-[10px] uppercase tracking-[0.2em] text-subtle">Tech Stack</span>
                                            <div className="flex flex-wrap gap-1.5">
                                                {journeyTimeline[effectiveIndex].tags.map((tag, index) => (
                                                    <Chip key={index}>{tag}</Chip>
                                                ))}
                                            </div>
                                        </div>
                                    )}
                                </motion.div>
                            </AnimatePresence>
                        </div>
                    </div>
                    )}
                </section>

            </div>
        </PageShell>
    );
};
