'use client';

import React, { useEffect, useState } from 'react';
import { Code2, Loader2, Github } from 'lucide-react';
import { FEATURED_PROJECTS } from '../data/featuredProjects';

interface GitHubRepo {
  name: string;
  description: string | null;
  html_url: string;
  language: string | null;
  archived: boolean;
  fork: boolean;
  stargazers_count: number;
  forks_count: number;
}

const DEMO_PROJECTS: GitHubRepo[] = [
  {
    name: 'jja_dev_lab',
    description: 'Laboratoire Symfony 7 : environnement de développement full stack',
    html_url: 'https://github.com/jeanniardJ/jja_dev_lab',
    language: 'PHP',
    archived: false,
    fork: false,
    stargazers_count: 0,
    forks_count: 0,
  },
  {
    name: 'jeanniardJ.github.io',
    description: 'Portfolio en React / TypeScript avec Tailwind CSS',
    html_url: 'https://github.com/jeanniardJ/jeanniardJ.github.io',
    language: 'TypeScript',
    archived: false,
    fork: false,
    stargazers_count: 0,
    forks_count: 0,
  },
  {
    name: 'JJA_DEV_LABS',
    description: 'Expérimentations et travaux de développement',
    html_url: 'https://github.com/jeanniardJ/JJA_DEV_LABS',
    language: 'PHP',
    archived: false,
    fork: false,
    stargazers_count: 0,
    forks_count: 0,
  },
];

// Display limit and caching
const DISPLAY_LIMIT = 6;
const CACHE_KEY = 'gh_repos_cache_v1';
const CACHE_TTL = 1000 * 60 * 60; // 1 hour

function getLanguageColor(language: string | null): string {
  if (!language) return 'text-lab-muted bg-lab-border/50';

  const lang = language.toLowerCase();
  if (lang === 'php') return 'text-lab-terminal bg-lab-terminal/10 border-lab-terminal/30';
  if (lang === 'javascript') return 'text-lab-primary bg-lab-primary/10 border-lab-primary/30';
  if (lang === 'typescript') return 'text-lab-primary bg-lab-primary/10 border-lab-primary/30';
  if (lang === 'html') return 'text-lab-cyan bg-lab-cyan/10 border-lab-cyan/30';
  if (lang === 'css') return 'text-white bg-white/10 border-white/30';
  if (lang === 'bash') return 'text-lab-muted bg-lab-muted/10 border-lab-muted/30';
  return 'text-lab-muted bg-lab-border/50 border-lab-border/50';
}

async function fetchGitHubProjects(retries = 3): Promise<GitHubRepo[]> {
  const GITHUB_USERNAME = 'jeanniardJ';
  const API_URL = `https://api.github.com/users/${GITHUB_USERNAME}/repos?sort=updated&per_page=20`;

  for (let attempt = 0; attempt < retries; attempt++) {
    try {
      const response = await fetch(API_URL);
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      const data = await response.json();

      if (!Array.isArray(data)) {
        throw new Error('Invalid response format');
      }

      if (data.length === 0) {
        return DEMO_PROJECTS;
      }

      return data;
    } catch (error) {
      if (attempt === retries - 1) {
        console.error('Failed to fetch GitHub projects:', error);
        return DEMO_PROJECTS;
      }
      const backoffDelay = Math.pow(2, attempt) * 1000;
      await new Promise((resolve) => setTimeout(resolve, backoffDelay));
    }
  }

  return DEMO_PROJECTS;
}

interface LoadedProjects {
  projects: GitHubRepo[];
  source: 'github' | 'demo';
  cached: boolean;
}

// Les projets phares ont déjà leur fiche au-dessus de la liste
function selectRepos(repos: GitHubRepo[]): GitHubRepo[] {
  const featuredUrls = FEATURED_PROJECTS.map((project) => project.repoUrl?.toLowerCase());
  return repos.filter((repo) => !featuredUrls.includes(repo.html_url.toLowerCase())).slice(0, DISPLAY_LIMIT);
}

function readCache(): GitHubRepo[] | null {
  try {
    const parsed = JSON.parse(localStorage.getItem(CACHE_KEY) ?? 'null');
    if (parsed?.ts && Array.isArray(parsed.data) && Date.now() - parsed.ts < CACHE_TTL) {
      return parsed.data;
    }
  } catch {
    // ignore storage and parse errors, then fetch
  }
  return null;
}

// Shared by the projects section and the hidden terminal
export async function loadProjects(): Promise<LoadedProjects> {
  const cachedData = readCache();
  if (cachedData) {
    return { projects: selectRepos(cachedData), source: 'github', cached: true };
  }

  const data = await fetchGitHubProjects();
  if (data === DEMO_PROJECTS) {
    return { projects: selectRepos(DEMO_PROJECTS), source: 'demo', cached: false };
  }

  const filtered = data.filter((p) => !p.archived && !p.fork);
  try {
    localStorage.setItem(CACHE_KEY, JSON.stringify({ ts: Date.now(), data: filtered }));
  } catch {
    // ignore storage errors (quota, private mode)
  }
  return { projects: selectRepos(filtered), source: 'github', cached: false };
}

export default function Projects() {
  const [projects, setProjects] = useState<GitHubRepo[]>([]);
  const [loading, setLoading] = useState(true);
  const [source, setSource] = useState<'github' | 'demo'>('demo');
  const [cached, setCached] = useState(false);

  useEffect(() => {
    loadProjects().then((result) => {
      setProjects(result.projects);
      setSource(result.source);
      setCached(result.cached);
      setLoading(false);
    });
  }, []);

  if (loading) {
    return (
      <section id="repos" className="mb-16 md:mb-24">
        <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-lab-primary border-b border-lab-primary/50 pb-4 mb-6 md:mb-10 flex items-center gap-3">
          <Code2 className="shrink-0 w-6 h-6 md:w-8 md:h-8 text-lab-cyan" />
          <span className="glow-text-primary">AUTRES DÉPÔTS GITHUB</span>
        </h2>
        <div className="text-center p-10 glass-panel border border-lab-border rounded-sm">
          <div className="text-lab-terminal font-mono text-xl animate-pulse flex items-center justify-center gap-3">
            <Loader2 className="w-5 h-5 animate-spin" />
            CHARGEMENT...
          </div>
          <p className="text-lab-muted text-sm mt-3">
            Chargement des dépôts publics depuis github.com/jeanniardJ
          </p>
        </div>
      </section>
    );
  }

  return (
    <section id="repos" className="mb-16 md:mb-24">
      <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-lab-primary border-b border-lab-primary/50 pb-4 mb-6 md:mb-10 flex items-center gap-3">
        <Code2 className="shrink-0 w-6 h-6 md:w-8 md:h-8 text-lab-cyan" />
        <span className="glow-text-primary">AUTRES DÉPÔTS GITHUB</span>
        {cached && (
          <span className="ml-3 text-xs font-mono px-2 py-1 bg-lab-border/20 text-lab-muted rounded-sm">
            CACHED
          </span>
        )}
      </h2>

      <div className="space-y-6">
        {projects.length === 0 ? (
          <div className="text-center p-10 glass-panel border border-lab-border rounded-sm">
            <p className="text-lab-muted font-mono">Aucun dépôt public pour le moment</p>
          </div>
        ) : (
          projects.map((project) => (
            <div
              key={project.name}
              className="glass-panel p-4 md:p-6 rounded-sm border border-lab-border hover:border-lab-primary/50 transition-colors"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1 min-w-0">
                  <h3 className="text-lg md:text-xl font-bold text-lab-primary mb-2 flex items-center gap-2 min-w-0">
                    <Github className="w-5 h-5 shrink-0" />
                    <span className="min-w-0 break-words">{project.name}</span>
                  </h3>
                  <p className="text-lab-text text-sm mb-3">
                    {project.description || 'Pas encore de description'}
                  </p>
                  <div className="flex flex-wrap gap-2 items-center">
                    {project.language && (
                      <span
                        className={`text-xs px-2 py-1 rounded-full border font-mono ${getLanguageColor(
                          project.language
                        )}`}
                      >
                        {project.language}
                      </span>
                    )}
                    {project.archived && (
                      <span className="text-xs px-2 py-1 rounded-full border border-lab-border/50 text-lab-muted font-mono">
                        ARCHIVED
                      </span>
                    )}
                    {project.fork && (
                      <span className="text-xs px-2 py-1 rounded-full border border-lab-cyan/30 text-lab-cyan font-mono">
                        FORKED
                      </span>
                    )}
                    <span className="text-xs text-lab-muted font-mono ml-auto">
                      ⭐ {project.stargazers_count} | 🍴 {project.forks_count}
                    </span>
                  </div>
                </div>
              </div>
              <a
                href={project.html_url}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 flex sm:inline-flex items-center justify-center min-h-11 px-4 py-2 bg-lab-primary text-black font-mono text-xs font-bold hover:bg-lab-cyan transition-colors rounded-sm"
              >
                VOIR LE DÉPÔT
              </a>
            </div>
          ))
        )}
      </div>

      {source === 'demo' && (
        <p className="text-center text-lab-muted text-xs font-mono mt-6">
          [DEMO_MODE] Affichage des données de démonstration. Les vrais projets seront chargés depuis GitHub.
        </p>
      )}
    </section>
  );
}
