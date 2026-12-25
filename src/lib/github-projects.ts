import type { Project } from '../data/portfolio';

/**
 * Auto-imports projects from GitHub.
 *
 * Any public repo of GITHUB_USERNAME tagged with the topic GITHUB_PROJECT_TOPIC
 * (default "portfolio"; set it to "*" to include every public repo) shows up on the site — title from the README's first
 * heading, description from the repo, tech stack from topics/languages,
 * highlights from the README's feature list, links from repo + homepage.
 */

const GITHUB_USERNAME = process.env.GITHUB_USERNAME || 'Vinay09876';
export const GITHUB_PROJECT_TOPIC = (process.env.GITHUB_PROJECT_TOPIC || 'portfolio').toLowerCase();
const API = 'https://api.github.com';

interface GitHubRepo {
    name: string;
    full_name: string;
    description: string | null;
    html_url: string;
    homepage: string | null;
    topics?: string[];
    language: string | null;
    fork: boolean;
    archived: boolean;
    private: boolean;
    created_at: string;
    pushed_at: string;
}

// Pretty names for common topic slugs
const TOPIC_LABELS: Record<string, string> = {
    nextjs: 'Next.js', 'next-js': 'Next.js', reactjs: 'React.js', react: 'React.js', 'react-native': 'React Native',
    typescript: 'TypeScript', javascript: 'JavaScript', nodejs: 'Node.js', 'node-js': 'Node.js', expressjs: 'Express.js',
    express: 'Express.js', tailwindcss: 'Tailwind CSS', tailwind: 'Tailwind CSS', postgresql: 'PostgreSQL', postgres: 'PostgreSQL',
    mongodb: 'MongoDB', mysql: 'MySQL', supabase: 'Supabase', prisma: 'Prisma ORM', drizzle: 'Drizzle ORM', 'drizzle-orm': 'Drizzle ORM',
    redux: 'Redux', 'redux-toolkit': 'Redux Toolkit', cloudflare: 'Cloudflare', 'cloudflare-workers': 'Cloudflare Workers',
    vercel: 'Vercel', netlify: 'Netlify', docker: 'Docker', 'github-actions': 'GitHub Actions', gemini: 'Gemini API',
    'gemini-api': 'Gemini API', openai: 'OpenAI', hono: 'Hono', vite: 'Vite', zod: 'Zod', neon: 'Neon', 'auth-js': 'Auth.js',
    nextauth: 'Auth.js', html: 'HTML5', css: 'CSS3', ai: 'AI', graphql: 'GraphQL', firebase: 'Firebase', stripe: 'Stripe',
};

// Technologies recognised in a repo's description / README, in display order
const KNOWN_TECH: [RegExp, string][] = [
    [/\bnext\.?js\b/i, 'Next.js'], [/\breact native\b/i, 'React Native'], [/\breact(\.js)?\b(?! native)/i, 'React.js'],
    [/\btypescript\b/i, 'TypeScript'], [/\bredux toolkit\b/i, 'Redux Toolkit'], [/\bnode\.?js\b/i, 'Node.js'],
    [/\bexpress(\.js)?\b/i, 'Express.js'], [/\bhono\b/i, 'Hono'], [/\bcloudflare workers?\b/i, 'Cloudflare Workers'],
    [/\bdurable objects?\b/i, 'Durable Objects'], [/\bpostgres(ql)?\b/i, 'PostgreSQL'], [/\bneon\b/i, 'Neon'],
    [/\bsupabase\b/i, 'Supabase'], [/\bprisma\b/i, 'Prisma ORM'], [/\bdrizzle\b/i, 'Drizzle ORM'], [/\bmongo(db)?\b/i, 'MongoDB'],
    [/\bmysql\b/i, 'MySQL'], [/\bredis\b/i, 'Redis'], [/\btailwind( css)?\b/i, 'Tailwind CSS'], [/\bzod\b/i, 'Zod'],
    [/\bauth\.js\b|\bnextauth\b/i, 'Auth.js'], [/\bgemini\b/i, 'Gemini API'], [/\bopenai\b/i, 'OpenAI'],
    [/\bdocker\b/i, 'Docker'], [/\bgithub actions\b/i, 'GitHub Actions'], [/\bvercel\b/i, 'Vercel'], [/\bnetlify\b/i, 'Netlify'],
    [/\bvite\b/i, 'Vite'], [/\bstripe\b/i, 'Stripe'], [/\brazorpay\b/i, 'Razorpay'], [/\bfirebase\b/i, 'Firebase'],
];

function detectTech(text: string): string[] {
    return KNOWN_TECH.filter(([re]) => re.test(text)).map(([, name]) => name);
}

function clip(text: string, max = 120): string {
    return text.length > max ? text.slice(0, max - 1).replace(/[\s,;:—-]+\S*$/, '') + '…' : text;
}

const label = (slug: string) =>
    TOPIC_LABELS[slug] ?? slug.split('-').map((w) => w.charAt(0).toUpperCase() + w.slice(1)).join(' ');

function headers(accept = 'application/vnd.github+json'): HeadersInit {
    const h: Record<string, string> = { Accept: accept, 'X-GitHub-Api-Version': '2022-11-28', 'User-Agent': 'ai-portfolio' };
    if (process.env.GITHUB_TOKEN) h.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
    return h;
}

async function gh<T>(path: string, accept?: string): Promise<T | null> {
    const res = await fetch(`${API}${path}`, { headers: headers(accept), next: { revalidate: 3600, tags: ['portfolio'] } });
    if (!res.ok) {
        if (res.status !== 404) console.error(`[github] ${path} -> ${res.status}`);
        return null;
    }
    return (accept?.includes('raw') ? await res.text() : await res.json()) as T;
}

/** Strip markdown emphasis/links/code so README text reads as plain prose. */
function plain(md: string): string {
    return md
        .replace(/!\[[^\]]*\]\([^)]*\)/g, '')
        .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
        .replace(/[*_`]+/g, '')
        .replace(/\s+/g, ' ')
        .trim();
}

function parseReadme(readme: string | null) {
    if (!readme) return { title: null as string | null, highlights: [] as string[] };

    const titleMatch = readme.match(/^#\s+(.+)$/m);
    const title = titleMatch ? plain(titleMatch[1]) : null;

    // Bullets under a features-like section; fall back to none (never setup/doc links)
    const lines = readme.split(/\r?\n/);
    const featureHeading = /^#{2,4}\s+.*(feature|what'?s built|highlight|what it does|key|capabilit)/i;
    const highlights: string[] = [];
    let inSection = false;
    for (const line of lines) {
        if (/^#{1,4}\s/.test(line)) {
            if (inSection && highlights.length) break;
            inSection = featureHeading.test(line);
            continue;
        }
        if (!inSection) continue;
        const bullet = line.match(/^\s{0,3}[-*]\s+(.+)/);
        if (bullet) {
            const text = clip(plain(bullet[1]));
            if (text) highlights.push(text);
            if (highlights.length === 4) break;
        }
    }
    return { title, highlights };
}

function prettifyName(name: string) {
    return name.replace(/[-_]+/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase()).trim();
}

async function repoToProject(repo: GitHubRepo): Promise<Project & { created_at: string }> {
    const [readme, languages] = await Promise.all([
        gh<string>(`/repos/${repo.full_name}/readme`, 'application/vnd.github.raw'),
        gh<Record<string, number>>(`/repos/${repo.full_name}/languages`),
    ]);
    const parsed = parseReadme(readme);

    // Description: first sentence; any further sentences become highlights if the README has none
    const sentences = (repo.description ?? '').split(/(?<=[.!?])\s+/).map((x) => x.trim()).filter(Boolean);
    const description = sentences.length > 1 && parsed.highlights.length === 0 ? sentences[0] : repo.description ?? '';
    const highlights = parsed.highlights.length ? parsed.highlights : sentences.slice(1).map((x) => clip(x)).slice(0, 4);

    // Tech stack: repo topics first, then technologies named in the description/README, then languages
    const topicStack = (repo.topics ?? []).filter((t) => t.toLowerCase() !== GITHUB_PROJECT_TOPIC).map(label);
    const detected = detectTech(`${repo.description ?? ''}\n${readme ?? ''}`);
    const languageStack = Object.keys(languages ?? {}).filter(
        (l) => !['HTML', 'CSS', 'SCSS', 'Shell', 'Dockerfile', 'Makefile', 'PLpgSQL', 'Batchfile', 'PowerShell'].includes(l)
    );
    const tech_stack = Array.from(new Set([...topicStack, ...detected, ...languageStack])).slice(0, 8);
    const title = parsed.title;

    const homepage = repo.homepage?.trim();
    return {
        id: `gh-${repo.name}`,
        title: title && title.length <= 40 ? title : prettifyName(repo.name),
        description,
        tech_stack,
        live_url: homepage ? (homepage.startsWith('http') ? homepage : `https://${homepage}`) : undefined,
        repo_url: repo.html_url,
        image_url: null,
        highlights,
        created_at: repo.created_at,
    };
}

/** Public, non-fork repos tagged with the portfolio topic, newest first. */
export async function fetchGitHubProjects(): Promise<(Project & { created_at: string })[]> {
    const repos = await gh<GitHubRepo[]>(`/users/${GITHUB_USERNAME}/repos?per_page=100&sort=created&type=owner`);
    if (!repos) return [];

    const tagged = repos
        .filter((r) => !r.fork && !r.private && !r.archived)
        .filter((r) => GITHUB_PROJECT_TOPIC === '*' || (r.topics ?? []).map((t) => t.toLowerCase()).includes(GITHUB_PROJECT_TOPIC))
        .sort((a, b) => b.created_at.localeCompare(a.created_at));

    return Promise.all(tagged.map(repoToProject));
}

const norm = (s?: string | null) => (s ?? '').toLowerCase().replace(/\.git$/, '').replace(/\/+$/, '').replace(/[^a-z0-9/:.]/g, '');

/**
 * Supabase projects stay as the curated source (they win on conflicts).
 * GitHub-only projects are added on top, newest first.
 */
export function mergeProjects(curated: Project[], fromGitHub: Project[]): Project[] {
    const curatedRepos = new Set(curated.map((p) => norm(p.repo_url)).filter(Boolean));
    const curatedLive = new Set(curated.map((p) => norm(p.live_url)).filter(Boolean));
    const curatedTitles = new Set(curated.map((p) => norm(p.title).replace(/[^a-z0-9]/g, '')));

    const fresh = fromGitHub.filter(
        (g) =>
            !curatedRepos.has(norm(g.repo_url)) &&
            !(g.live_url && curatedLive.has(norm(g.live_url))) &&
            !curatedTitles.has(norm(g.title).replace(/[^a-z0-9]/g, ''))
    );
    return [...fresh, ...curated];
}
