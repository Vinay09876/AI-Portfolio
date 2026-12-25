'use client';

import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { ArrowUpRight, Github, Plus, Minus } from 'lucide-react';
import { PageHeader, PageShell, SpotlightCard, Chip } from './ui';

// Deterministic generative cover for projects without an image
const COVER_PALETTES = [
    ['var(--accent)', 'var(--amber)'],
    ['var(--violet)', 'var(--accent)'],
    ['var(--amber)', 'var(--violet)'],
];

const GeneratedCover: React.FC<{ title: string; index: number }> = ({ title, index }) => {
    const [a, b] = COVER_PALETTES[index % COVER_PALETTES.length];
    const initials = title
        .split(/\s+/)
        .filter(Boolean)
        .slice(0, 2)
        .map((w) => w[0])
        .join('');
    return (
        <div className="relative h-full w-full overflow-hidden bg-surface-2">
            <div
                className="absolute -left-1/4 -top-1/3 h-[130%] w-[80%] rounded-full opacity-70 blur-3xl transition-transform duration-[1.2s] group-hover:translate-x-[15%]"
                style={{ background: `radial-gradient(circle, ${a}, transparent 65%)` }}
            />
            <div
                className="absolute -bottom-1/3 -right-1/4 h-[120%] w-[70%] rounded-full opacity-60 blur-3xl transition-transform duration-[1.2s] group-hover:-translate-x-[15%]"
                style={{ background: `radial-gradient(circle, ${b}, transparent 65%)` }}
            />
            <div className="absolute inset-0 bg-grid opacity-40" />
            <div className="absolute inset-0 grain" />
            <span className="absolute bottom-3 right-5 font-display text-[7rem] italic leading-none text-fg/85 transition-transform duration-700 group-hover:-translate-y-1 group-hover:scale-105">
                {initials}
            </span>
        </div>
    );
};

export const ProjectsPage: React.FC = () => {
    const { portfolio } = useApp();
    const { projects } = portfolio;
    const [showAll, setShowAll] = useState(false);

    const visibleProjects = showAll ? projects : projects.slice(0, 4);

    return (
        <PageShell className="max-w-6xl">
            <div className="space-y-14">
                {/* Page Header */}
                <PageHeader
                    eyebrow="Portfolio · Selected work"
                    title={<>Featured <em className="text-gradient pr-2">projects</em></>}
                    description="A curated selection of applications and systems I have designed and engineered, showcasing modern full-stack methodologies, AI integrations, and real-time collaborative state."
                    aside={
                        <div className="flex items-baseline gap-2 font-mono text-subtle">
                            <span className="font-display text-7xl not-italic leading-none text-fg">
                                {String(projects.length).padStart(2, '0')}
                            </span>
                            <span className="text-[11px] uppercase tracking-[0.2em]">Projects</span>
                        </div>
                    }
                />

                {/* Projects Grid */}
                <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                        {visibleProjects.map((project, index) => (
                            <div
                                key={project.id}
                                className="animate-rise [content-visibility:auto] [contain-intrinsic-size:auto_640px]"
                                style={{ animationDelay: `${(index % 4) * 0.04}s` }}
                            >
                                <SpotlightCard
                                    as="article"
                                    className="group flex h-full flex-col overflow-hidden rounded-3xl border border-line bg-surface/70 transition-all duration-500 hover:-translate-y-1 hover:border-line-strong hover:shadow-[0_30px_60px_-30px_rgba(0,0,0,0.4)]"
                                >
                                    {/* Project Image Panel */}
                                    <div className="relative z-10 m-2 aspect-[16/10] overflow-hidden rounded-[18px]">
                                        {project.image_url ? (
                                            <img
                                                src={project.image_url}
                                                alt={project.title}
                                                loading={index < 2 ? 'eager' : 'lazy'}
                                                decoding="async"
                                                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.05]"
                                                referrerPolicy="no-referrer"
                                            />
                                        ) : (
                                            <GeneratedCover title={project.title} index={index} />
                                        )}
                                        <span className="absolute left-3 top-3 rounded-full bg-bg/80 px-2.5 py-1 font-mono text-[10px] tracking-wider text-fg">
                                            {String(index + 1).padStart(2, '0')}
                                        </span>
                                        {project.id.startsWith('gh-') && (
                                            <span className="absolute right-3 top-3 flex items-center gap-1.5 rounded-full bg-bg/85 px-2.5 py-1 font-mono text-[10px] tracking-wider text-fg" title="Imported automatically from GitHub">
                                                <Github className="h-3 w-3" />
                                                Synced
                                            </span>
                                        )}
                                        <div className="absolute inset-0 flex items-end bg-gradient-to-t from-black/60 via-black/0 to-transparent p-4 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                                            <div className="flex gap-2">
                                                {project.live_url && (
                                                    <a
                                                        href={project.live_url}
                                                        target="_blank"
                                                        rel="noopener noreferrer"
                                                        className="flex items-center gap-1.5 rounded-full bg-white px-3.5 py-1.5 text-xs font-semibold text-black transition-transform hover:scale-105"
                                                    >
                                                        Live Demo
                                                        <ArrowUpRight className="h-3.5 w-3.5" />
                                                    </a>
                                                )}
                                                {!project.live_url && project.repo_url && (
                                                    <a
                                                        href={project.repo_url}
                                                        target="_blank"
                                                        rel="noopener noreferrer"
                                                        className="flex items-center gap-1.5 rounded-full border border-white/20 bg-black/80 px-3.5 py-1.5 text-xs font-semibold text-white transition-transform hover:scale-105"
                                                    >
                                                        <Github className="h-3.5 w-3.5" />
                                                        View on GitHub
                                                    </a>
                                                )}
                                            </div>
                                        </div>
                                    </div>

                                    {/* Card Body */}
                                    <div className="relative z-10 flex flex-1 flex-col justify-between gap-5 px-5 pb-5 pt-3">
                                        <div className="space-y-3">
                                            <h3 className="font-display text-[30px] leading-[1.05] text-fg">
                                                {project.title}
                                            </h3>
                                            <p className="text-[14px] leading-relaxed text-muted">
                                                {project.description}
                                            </p>

                                            {project.highlights && project.highlights.length > 0 && (
                                                <div className="space-y-2 pt-2">
                                                    <span className="block font-mono text-[10px] uppercase tracking-[0.2em] text-subtle">Key Highlights</span>
                                                    <ul className="space-y-1.5">
                                                        {project.highlights.map((highlight, idx) => (
                                                            <li key={idx} className="flex items-start gap-2.5 text-[13px] text-fg/80">
                                                                <span className="mt-[7px] h-1 w-3 shrink-0 rounded-full bg-accent" />
                                                                <span className="leading-relaxed">{highlight}</span>
                                                            </li>
                                                        ))}
                                                    </ul>
                                                </div>
                                            )}
                                        </div>

                                        {/* Tech Stack Tags & Footer Actions */}
                                        <div className="shrink-0 space-y-4 border-t border-line pt-4">
                                            <div className="flex flex-wrap gap-1.5">
                                                {project.tech_stack.map((tech) => (
                                                    <Chip key={tech}>{tech}</Chip>
                                                ))}
                                            </div>

                                            <div className="flex items-center gap-2 text-xs">
                                                {project.live_url && (
                                                    <a
                                                        href={project.live_url}
                                                        target="_blank"
                                                        rel="noopener noreferrer"
                                                        className="group/link flex items-center gap-1.5 rounded-full bg-fg px-3.5 py-2 font-semibold text-bg transition-all hover:bg-accent hover:text-white"
                                                    >
                                                        Live Demo
                                                        <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5" />
                                                    </a>
                                                )}
                                                {project.repo_url && (
                                                    <a
                                                        href={project.repo_url}
                                                        target="_blank"
                                                        rel="noopener noreferrer"
                                                        className="flex items-center gap-1.5 rounded-full border border-line-strong px-3.5 py-2 font-semibold text-fg transition-colors hover:border-fg"
                                                    >
                                                        <Github className="h-3.5 w-3.5" />
                                                        View Code
                                                    </a>
                                                )}
                                            </div>
                                        </div>
                                    </div>
                                </SpotlightCard>
                            </div>
                        ))}
                </div>

                {/* Show More / Show Less Toggle */}
                {projects.length > 4 && (
                    <div className="flex justify-center">
                        <button
                            onClick={() => setShowAll(!showAll)}
                            className="group flex items-center gap-3 rounded-full border border-line-strong bg-surface/70 py-2 pl-5 pr-2 text-sm font-medium text-fg transition-all hover:border-fg cursor-pointer"
                        >
                            {showAll ? 'Show Less' : `Show ${projects.length - 4} More Projects`}
                            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-fg text-bg transition-transform duration-300 group-hover:rotate-90">
                                {showAll ? <Minus className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
                            </span>
                        </button>
                    </div>
                )}
            </div>
        </PageShell>
    );
};
