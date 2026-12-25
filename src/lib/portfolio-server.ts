import { unstable_cache } from 'next/cache';
import { supabase } from './superbase';
import type { PortfolioContent } from '../data/portfolio';
import { fetchGitHubProjects, mergeProjects } from './github-projects';

export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'https://portfolio.vinaycode.com').replace(/\/$/, '');

async function fetchPortfolio(): Promise<PortfolioContent> {
    const [profileRes, experienceRes, skillsRes, projectRes, educationRes, githubProjects] = await Promise.all([
        supabase.from('profile').select('*').single(),
        supabase.from('experience').select('*').order('sort_order'),
        supabase.from('skill_categories').select('*').order('sort_order'),
        supabase.from('projects').select('*').order('sort_order'),
        supabase.from('education').select('*').order('sort_order'),
        // GitHub is a bonus source: if it is down or rate-limited, the curated projects still load
        fetchGitHubProjects().catch((err) => {
            console.error('[portfolio] GitHub projects unavailable:', err);
            return [];
        })
    ]);

    const error = profileRes.error || experienceRes.error || skillsRes.error || projectRes.error || educationRes.error;
    if (error) throw new Error(error.message);

    return {
        profile: profileRes.data,
        experience: experienceRes.data ?? [],
        skills: skillsRes.data ?? [],
        projects: mergeProjects(projectRes.data ?? [], githubProjects),
        education: educationRes.data ?? []
    };
}

/** Portfolio content, cached on the server and refreshed at most once an hour. */
export const getPortfolio = unstable_cache(fetchPortfolio, ['portfolio-content'], {
    revalidate: 3600,
    tags: ['portfolio']
});

/** Same as getPortfolio, but never throws — returns null so the client can fall back to fetching. */
export async function getPortfolioSafe(): Promise<PortfolioContent | null> {
    try {
        return await getPortfolio();
    } catch (err) {
        console.error('[portfolio] server fetch failed:', err);
        return null;
    }
}
