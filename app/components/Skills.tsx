import React from 'react';
import { Server, Layers, Settings2 } from 'lucide-react';

export type SkillLevel = 'Maîtrisé' | 'Pratiqué' | 'Notions';

export interface Skill {
  name: string;
  level: SkillLevel;
  /** Projets du portfolio où la compétence est utilisée */
  usedIn?: string;
}

export const BACKEND_SKILLS: Skill[] = [
  { name: 'PHP & Symfony (Architecture MVC)', level: 'Maîtrisé', usedIn: 'JJA DEV LABS' },
  { name: 'SQL (PostgreSQL / MariaDB)', level: 'Maîtrisé', usedIn: 'DomusLab, JJA DEV LABS' },
  { name: 'C# / .NET (MVC, MVVM, API REST)', level: 'Pratiqué', usedIn: 'DomusLab' },
  { name: 'C++', level: 'Notions' },
];

export const FRONTEND_SKILLS: Skill[] = [
  { name: 'HTML / CSS (Tailwind CSS)', level: 'Maîtrisé', usedIn: 'JJA DEV LABS, ce portfolio' },
  { name: 'JavaScript Vanilla & ES6+', level: 'Pratiqué', usedIn: 'JJA DEV LABS' },
  { name: 'React / Twig (Templating)', level: 'Pratiqué', usedIn: 'ce portfolio, JJA DEV LABS' },
];

export const DEVOPS_TOOLS = [
  'Docker & Vmware Esxi',
  'Webpack',
  'Git / GitHub & CI/CD',
  'Agile / Kanban / Scrum',
  'Réseaux Cisco / Systèmes Ubuntu',
  'Bash / Scripting',
];

const LEVEL_STYLES: Record<SkillLevel, string> = {
  Maîtrisé: 'border-lab-terminal/60 bg-lab-terminal/10 text-lab-terminal',
  Pratiqué: 'border-lab-cyan/60 bg-lab-cyan/10 text-lab-cyan',
  Notions: 'border-lab-muted/60 bg-lab-muted/10 text-lab-text',
};

function SkillList({ skills }: { skills: Skill[] }) {
  return (
    <ul className="divide-y divide-lab-border/60">
      {skills.map(({ name, level, usedIn }) => (
        <li key={name} className="py-3 first:pt-0 last:pb-0 flex items-start justify-between gap-3">
          <div className="min-w-0">
            <p className="font-mono text-sm text-lab-text">{name}</p>
            {usedIn && <p className="mt-1 text-xs text-lab-muted">Utilisé dans {usedIn}</p>}
          </div>
          <span className={`shrink-0 px-2 py-0.5 border rounded-sm font-mono text-xs ${LEVEL_STYLES[level]}`}>
            {level}
          </span>
        </li>
      ))}
    </ul>
  );
}

export default function Skills() {
  return (
    <section id="skills" className="mb-16 md:mb-24">
      <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-lab-primary border-b border-lab-primary/50 pb-4 mb-6 md:mb-10 flex items-center gap-3">
        <Server className="shrink-0 w-6 h-6 md:w-8 md:h-8 text-lab-cyan" />
        <span className="glow-text-primary">MODULES & EXPERTISE (COMPÉTENCES)</span>
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-10">
        {/* Back-end / Architecture */}
        <div className="glass-panel p-4 md:p-6 rounded-sm border border-lab-border space-y-4">
          <h3 className="text-xl font-bold text-lab-terminal mb-4 flex items-center gap-2">
            <Server className="w-5 h-5" />
            Back-end & Architecture (PHP/SQL)
          </h3>

          <SkillList skills={BACKEND_SKILLS} />
        </div>

        {/* Front-end / UI */}
        <div className="glass-panel p-4 md:p-6 rounded-sm border border-lab-border space-y-4">
          <h3 className="text-xl font-bold text-lab-primary mb-4 flex items-center gap-2">
            <Layers className="w-5 h-5" />
            Front-end & Interface (JS/React)
          </h3>

          <SkillList skills={FRONTEND_SKILLS} />
        </div>

        {/* Outils et Ops */}
        <div className="md:col-span-2 glass-panel p-4 md:p-6 rounded-sm border border-lab-border">
          <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
            <Settings2 className="w-5 h-5 text-lab-muted" />
            Outils & DevOps (Intégration/Infra)
          </h3>
          <div className="flex flex-wrap gap-2 md:gap-4 text-xs font-mono">
            {DEVOPS_TOOLS.map((tool) => (
              <span
                key={tool}
                className="px-3 py-1 bg-lab-border/50 text-lab-cyan rounded-full border border-lab-cyan/30"
              >
                {tool}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
