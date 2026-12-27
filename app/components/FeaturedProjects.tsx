import React from 'react';
import Image from 'next/image';
import { Blocks, Github, Lock, Star } from 'lucide-react';
import { FEATURED_PROJECTS } from '../data/featuredProjects';

export default function FeaturedProjects() {
  return (
    <section id="projects" className="mb-16 md:mb-24">
      <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-lab-primary border-b border-lab-primary/50 pb-4 mb-6 md:mb-10 flex items-center gap-3">
        <Star className="shrink-0 w-6 h-6 md:w-8 md:h-8 text-lab-cyan" />
        <span className="glow-text-primary">PROJETS PHARES</span>
      </h2>

      <div className="space-y-6 md:space-y-8">
        {FEATURED_PROJECTS.map((project) => (
          <article
            key={project.name}
            className="glass-panel rounded-sm overflow-hidden lg:grid lg:grid-cols-2"
          >
            {project.image ? (
              <Image
                src={project.image.src}
                alt={project.image.alt}
                width={1280}
                height={800}
                className="w-full h-auto lg:h-full object-cover object-top border-b lg:border-b-0 lg:border-r border-lab-border"
              />
            ) : (
              <div
                aria-hidden="true"
                className="grid-bg flex items-center justify-center h-32 lg:h-full border-b lg:border-b-0 lg:border-r border-lab-border"
              >
                <Blocks className="w-16 h-16 lg:w-24 lg:h-24 text-lab-terminal" />
              </div>
            )}

            <div className="p-4 md:p-6 min-w-0">
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                <h3 className="text-xl md:text-2xl font-bold text-white">{project.name}</h3>
                {project.status && (
                  <span className="text-xs font-mono px-2 py-1 rounded-full border border-lab-terminal/40 text-lab-terminal">
                    {project.status}
                  </span>
                )}
              </div>
              <p className="text-lab-cyan mt-1 mb-4">{project.tagline}</p>

              <dl className="space-y-3 text-sm">
                <div>
                  <dt className="font-mono text-xs uppercase text-lab-muted">Le besoin</dt>
                  <dd className="text-lab-text">{project.problem}</dd>
                </div>
                <div>
                  <dt className="font-mono text-xs uppercase text-lab-muted">Mon rôle</dt>
                  <dd className="text-lab-text">{project.role}</dd>
                </div>
              </dl>

              <ul className="mt-4 space-y-2 text-sm text-lab-text">
                {project.highlights.map((highlight) => (
                  <li key={highlight} className="flex items-start gap-2">
                    <span className="text-lab-terminal font-mono shrink-0" aria-hidden="true">&gt;</span>
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>

              <ul aria-label="Technologies" className="mt-4 flex flex-wrap gap-2 text-xs font-mono">
                {project.technologies.map((technology) => (
                  <li key={technology} className="px-3 py-1 rounded-full bg-lab-border/50 text-lab-cyan border border-lab-cyan/30">
                    {technology}
                  </li>
                ))}
              </ul>

              {project.repoUrl ? (
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Voir le code de ${project.name}`}
                  className="mt-5 flex sm:inline-flex items-center justify-center gap-2 min-h-11 px-4 py-2 bg-lab-primary text-black font-mono text-xs font-bold hover:bg-lab-cyan transition-colors rounded-sm"
                >
                  <Github className="w-4 h-4" /> VOIR LE CODE
                </a>
              ) : (
                <p className="mt-5 flex items-center gap-2 text-sm text-lab-muted">
                  <Lock className="w-4 h-4 shrink-0" /> Dépôt privé, présentation sur demande
                </p>
              )}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
