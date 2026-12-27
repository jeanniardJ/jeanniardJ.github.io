'use client';

import React, { useEffect, useRef, useState } from 'react';
import { X } from 'lucide-react';
import { FORMATIONS } from './Formations';
import { FEATURED_PROJECTS } from '../data/featuredProjects';
import { loadProjects } from './Projects';
import { BACKEND_SKILLS, DEVOPS_TOOLS, FRONTEND_SKILLS } from './Skills';
import MatrixRain from './MatrixRain';

type Line = { id: number; content: React.ReactNode };

const QUICK_COMMANDS = ['help', 'whoami', 'skills', 'formations', 'projets', 'stage', 'contact', 'clear'];

const HELP = [
  ['whoami', 'qui suis-je ?'],
  ['skills', 'mes compétences'],
  ['formations', 'mon parcours'],
  ['projets', 'mes réalisations'],
  ['stage', 'ce que je recherche'],
  ['contact', 'me joindre'],
  ['goto <section>', 'aller à une section'],
  ['clear', "vider l'écran"],
  ['exit', 'fermer le terminal'],
];

// Nom saisi (sans accent) -> id de la section dans la page
const SECTIONS: Record<string, string> = {
  accueil: 'welcome',
  formations: 'formations',
  formation: 'formations',
  skills: 'skills',
  competences: 'skills',
  methode: 'methodology',
  projets: 'projects',
  projects: 'projects',
  contact: 'contact',
};

const ALIASES: Record<string, string> = {
  aide: 'help',
  '?': 'help',
  competences: 'skills',
  formation: 'formations',
  projects: 'projets',
  ls: 'projets',
  cls: 'clear',
  quit: 'exit',
};

const HIRE_STEPS = [
  '[sudo] vérification des droits du recruteur... OK',
  'Téléchargement de jonathan-jeanniard (stage 2027)...',
  '[##########----------] 50 %',
  '[####################] 100 %',
  'Installation de la motivation... déjà présente',
];

const linkClass = 'text-lab-cyan underline underline-offset-4 inline-flex items-center min-h-11 sm:min-h-0 break-all';

function ExternalLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={linkClass}>
      {children}
    </a>
  );
}

function normalize(value: string): string {
  return value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim()
    .replace(/\s+/g, ' ');
}

export default function SecretTerminal({ onClose }: { onClose: () => void }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const outputRef = useRef<HTMLDivElement>(null);
  const nextId = useRef(1);
  const timers = useRef<number[]>([]);
  const [lines, setLines] = useState<Line[]>([
    {
      id: 0,
      content: (
        <>
          <p className="text-lab-terminal">Accès accordé. Bien vu, vous avez trouvé le terminal.</p>
          <p>Tapez « help » ou touchez une commande.</p>
        </>
      ),
    },
  ]);
  const [input, setInput] = useState('');
  const [history, setHistory] = useState<string[]>([]);
  const [historyIndex, setHistoryIndex] = useState(0);
  const [matrix, setMatrix] = useState(false);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (dialog && !dialog.open) dialog.showModal();
    // Sur écran tactile, ne pas ouvrir le clavier d'office
    if (window.matchMedia('(pointer: fine)').matches) inputRef.current?.focus();
    const pending = timers.current;
    return () => pending.forEach((timer) => window.clearTimeout(timer));
  }, []);

  useEffect(() => {
    const output = outputRef.current;
    if (output) output.scrollTop = output.scrollHeight;
  }, [lines]);

  const print = (content: React.ReactNode) => {
    const id = nextId.current++;
    setLines((current) => [...current, { id, content }]);
  };

  const later = (delay: number, action: () => void) => {
    timers.current.push(window.setTimeout(action, delay));
  };

  const cancelPending = () => {
    timers.current.forEach((timer) => window.clearTimeout(timer));
    timers.current.length = 0;
  };

  const showProjects = async () => {
    print(
      <>
        <p className="text-lab-terminal">Projets phares</p>
        <ul className="space-y-1">
          {FEATURED_PROJECTS.map((project) => (
            <li key={project.name}>
              {project.repoUrl ? <ExternalLink href={project.repoUrl}>{project.name}</ExternalLink> : <span className="text-white">{project.name}</span>}
              <span className="block text-lab-muted">{project.tagline}</span>
            </li>
          ))}
        </ul>
      </>
    );
    print(<p className="text-lab-muted">Autres dépôts, interrogation de GitHub...</p>);
    const { projects } = await loadProjects();
    print(
      projects.length === 0 ? (
        <p>Aucun dépôt public pour le moment.</p>
      ) : (
        <ul className="space-y-1">
          {projects.map((project) => (
            <li key={project.name}>
              <ExternalLink href={project.html_url}>{project.name}</ExternalLink>
              {project.language && <span className="text-lab-muted"> [{project.language}]</span>}
            </li>
          ))}
        </ul>
      )
    );
  };

  const goTo = (target: string) => {
    const section = document.getElementById(SECTIONS[target] ?? '');
    if (!section) {
      print(<p>Usage : goto accueil | formations | skills | methode | projets | contact</p>);
      return;
    }
    dialogRef.current?.close();
    section.scrollIntoView();
  };

  const run = (raw: string) => {
    const typed = normalize(raw);
    if (!typed) return;
    const command = ALIASES[typed] ?? typed;

    cancelPending();
    setHistory([...history, raw]);
    setHistoryIndex(history.length + 1);
    setInput('');

    if (command === 'clear') {
      setLines([]);
      return;
    }
    if (command === 'exit') {
      dialogRef.current?.close();
      return;
    }

    print(
      <p className="text-white break-words">
        <span className="text-lab-cyan">$ </span>
        {raw}
      </p>
    );

    if (command === 'goto' || command.startsWith('goto ')) {
      goTo(command.slice(5));
      return;
    }

    switch (command) {
      case 'help':
        print(
          <>
            <dl className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-1">
              {HELP.map(([name, description]) => (
                <React.Fragment key={name}>
                  <dt className="text-lab-terminal">{name}</dt>
                  <dd>{description}</dd>
                </React.Fragment>
              ))}
            </dl>
            <p className="text-lab-muted mt-2">Certaines commandes ne figurent pas ici. « sudo hire-me », par exemple...</p>
          </>
        );
        break;
      case 'whoami':
        print(
          <>
            <p>Jonathan Jeanniard, développeur Full Stack (C# / .NET, PHP / Symfony, React).</p>
            <p>De technicien réseau à développeur : comprendre avant de coder.</p>
          </>
        );
        break;
      case 'skills':
        print(
          <ul className="space-y-1">
            {[...BACKEND_SKILLS, ...FRONTEND_SKILLS].map((skill) => (
              <li key={skill.name}>
                <span className="text-lab-terminal">{String(skill.percentage).padStart(3, ' ')} %</span> {skill.name}
              </li>
            ))}
            <li className="text-lab-muted">Outils : {DEVOPS_TOOLS.join(', ')}</li>
          </ul>
        );
        break;
      case 'formations':
        print(
          <ul className="space-y-2">
            {FORMATIONS.map((formation) => (
              <li key={formation.title}>
                <span className="text-lab-terminal">{formation.period}</span> {formation.title}
                <span className="block text-lab-muted">
                  {formation.level}, {formation.place}
                </span>
              </li>
            ))}
          </ul>
        );
        break;
      case 'projets':
        void showProjects();
        break;
      case 'stage':
        print(
          <ul className="space-y-1">
            <li><span className="text-lab-terminal">Quand :</span> janvier à juin 2027, puis du 3 janvier au 24 mars 2028</li>
            <li><span className="text-lab-terminal">Où :</span> Toulouse / Montauban, sur site ou hybride</li>
            <li><span className="text-lab-terminal">Ensuite :</span> poursuivre en alternance</li>
          </ul>
        );
        break;
      case 'contact':
        print(
          <ul className="space-y-1">
            <li><a href="mailto:jonathan@jja-dev.fr" className={linkClass}>jonathan@jja-dev.fr</a></li>
            <li><ExternalLink href="https://linkedin.com/in/jonathan-jeanniard">LinkedIn</ExternalLink></li>
            <li><ExternalLink href="https://github.com/jeanniardJ">GitHub</ExternalLink></li>
          </ul>
        );
        break;
      case 'sudo hire-me':
        HIRE_STEPS.forEach((step, index) => later(index * 450, () => print(<p>{step}</p>)));
        later(HIRE_STEPS.length * 450, () =>
          print(
            <>
              <p className="glow-text-terminal font-bold">STAGE 2027 : ACCÈS ACCORDÉ</p>
              <a href="mailto:jonathan@jja-dev.fr?subject=Stage%202027" className={linkClass}>
                Finaliser le recrutement
              </a>
            </>
          )
        );
        break;
      case 'matrix':
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
          print(<p className="text-lab-terminal">Suivez le lapin blanc. (Animations réduites sur votre appareil.)</p>);
        } else {
          print(<p className="text-lab-terminal">Suivez le lapin blanc...</p>);
          setMatrix(true);
        }
        break;
      case 'rm -rf /':
        print(<p>Belle tentative. Ce portfolio est en lecture seule, et sauvegardé sur GitHub.</p>);
        break;
      default:
        print(
          <p className="break-words">
            {command.startsWith('sudo') ? 'Droits insuffisants. Essayez « sudo hire-me ».' : `Commande inconnue : ${raw}. Tapez « help ».`}
          </p>
        );
    }
  };

  const browseHistory = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key !== 'ArrowUp' && event.key !== 'ArrowDown') return;
    event.preventDefault();
    const step = event.key === 'ArrowUp' ? -1 : 1;
    const index = Math.min(Math.max(historyIndex + step, 0), history.length);
    setHistoryIndex(index);
    setInput(history[index] ?? '');
  };

  return (
    <dialog
      ref={dialogRef}
      onClose={onClose}
      aria-label="Terminal"
      className="m-0 md:m-auto w-full max-w-none h-dvh max-h-none md:w-[min(48rem,90vw)] md:h-[min(36rem,85vh)] bg-lab-bg text-lab-text md:border md:border-lab-terminal/50 md:rounded-sm backdrop:bg-black/70 font-mono text-sm"
    >
      <div className="relative h-full flex flex-col">
        <div className="flex items-center justify-between gap-3 pl-4 pr-1 border-b border-lab-border bg-lab-panel">
          <span className="text-xs text-lab-terminal truncate">visiteur@jeanniard: ~</span>
          <button
            type="button"
            onClick={() => dialogRef.current?.close()}
            aria-label="Fermer le terminal"
            className="w-11 h-11 shrink-0 flex items-center justify-center text-lab-muted hover:text-white"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div ref={outputRef} role="log" aria-live="polite" tabIndex={0} aria-label="Sortie du terminal" className="flex-1 min-h-0 overflow-y-auto overscroll-contain p-4 space-y-3 outline-none">
          {lines.map((line) => (
            <div key={line.id}>{line.content}</div>
          ))}
        </div>

        <div className="flex gap-2 overflow-x-auto px-4 py-2 border-t border-lab-border shrink-0">
          {QUICK_COMMANDS.map((command) => (
            <button
              key={command}
              type="button"
              onClick={() => run(command)}
              className="shrink-0 min-h-11 px-3 text-xs border border-lab-border text-lab-cyan rounded-sm hover:border-lab-cyan"
            >
              {command}
            </button>
          ))}
        </div>

        <form
          onSubmit={(event) => {
            event.preventDefault();
            run(input);
          }}
          className="flex items-center gap-2 px-4 pb-[env(safe-area-inset-bottom)] border-t border-lab-border bg-lab-panel shrink-0"
        >
          <span className="text-lab-cyan" aria-hidden="true">$</span>
          <input
            ref={inputRef}
            value={input}
            onChange={(event) => setInput(event.target.value)}
            onKeyDown={browseHistory}
            aria-label="Commande"
            placeholder="help"
            autoCapitalize="none"
            autoCorrect="off"
            autoComplete="off"
            spellCheck={false}
            enterKeyHint="go"
            className="flex-1 min-w-0 h-12 bg-transparent text-base md:text-sm text-lab-terminal outline-none placeholder:text-lab-muted"
          />
        </form>

        {matrix && <MatrixRain onEnd={() => setMatrix(false)} />}
      </div>
    </dialog>
  );
}
