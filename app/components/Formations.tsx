import React from 'react';
import { GraduationCap } from 'lucide-react';

export default function Formations() {
  const formations = [
    {
      period: '2026 - 2028',
      title: "Concepteur Développeur d'Applications",
      level: 'Niveau 6 (Bac+3)',
      place: 'ESRP de Millau (12)',
      details: "Conception et développement d'applications sécurisées, architecture logicielle, bases de données SQL et NoSQL, tests, documentation et DevOps.",
      current: true,
    },
    {
      period: '2019 - 2021',
      title: 'Développeur Web et Web Mobile',
      level: 'Niveau 5 (Bac+2)',
      place: 'ESRP de Mulhouse (68)',
      details: "Conception et développement d'applications web sur mesure : PHP, Symfony, HTML/CSS, JavaScript et CMS.",
      current: false,
    },
    {
      period: '2013 - 2015',
      title: "Technicien Réseaux et Télécoms d'Entreprise",
      level: 'Niveau 4 (Bac)',
      place: 'ESRP de Mulhouse (68)',
      details: 'Installation, configuration et maintenance des réseaux LAN/WAN et des équipements télécoms.',
      current: false,
    },
  ];

  return (
    <section id="formations" className="mb-16 md:mb-24">
      <h2 className="text-xl md:text-2xl font-bold text-lab-primary border-b border-lab-border/50 pb-2 mb-6 md:mb-8 flex items-center gap-3">
        <GraduationCap className="shrink-0 w-6 h-6 text-lab-terminal" /> PARCOURS DE FORMATION
      </h2>
      <div className="grid gap-4 md:gap-6 md:grid-cols-3">
        {formations.map((f) => (
          <div
            key={f.title}
            className={`glass-panel p-4 md:p-6 rounded-sm border ${f.current ? 'border-lab-terminal/60' : 'border-lab-border'}`}
          >
            <div className="font-mono text-xs uppercase text-lab-muted mb-2">{f.period}{f.current ? ' // EN COURS' : ''}</div>
            <h3 className="text-lg font-bold text-white mb-1">{f.title}</h3>
            <div className="text-sm text-lab-terminal mb-1">{f.level}</div>
            <div className="text-sm text-lab-cyan mb-3">{f.place}</div>
            <p className="text-sm text-lab-text">{f.details}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
