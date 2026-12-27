import React from 'react';
import { Activity } from 'lucide-react';

export default function Metrics() {
  return (
    <section id="metrics" className="mb-16 md:mb-24">
      <h2 className="text-xl md:text-2xl font-bold text-lab-primary border-b border-lab-border/50 pb-2 mb-6 md:mb-8 flex items-center gap-3">
        <Activity className="shrink-0 w-6 h-6 text-lab-terminal" /> ANALYSE OPÉRATIONNELLE
      </h2>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-6">
        <div className="glass-panel p-4 md:p-5 min-w-0 break-words rounded-sm border border-lab-border">
          <div className="text-lab-muted font-mono text-xs uppercase mb-2">Expérience Opérationnelle</div>
          <div className="text-3xl md:text-4xl font-bold text-lab-primary">2+</div>
          <div className="text-sm text-lab-text">Années de développement</div>
        </div>
        <div className="glass-panel p-4 md:p-5 min-w-0 break-words rounded-sm border border-lab-border">
          <div className="text-lab-muted font-mono text-xs uppercase mb-2">Formation Clé</div>
          <div className="text-sm sm:text-base md:text-xl font-bold text-lab-terminal mt-1">Concepteur Développeur d&apos;Applications</div>
          <div className="text-sm text-lab-text">Niveau 6 (Bac+3) - ESRP Millau, 2026-2028</div>
        </div>
        <div className="glass-panel p-4 md:p-5 min-w-0 break-words rounded-sm border border-lab-border">
          <div className="text-lab-muted font-mono text-xs uppercase mb-2">Vision IT</div>
          <div className="text-xl md:text-4xl font-bold text-white">Full Stack / Infra</div>
          <div className="text-sm text-lab-text">Du backend au réseau</div>
        </div>
        <div className="glass-panel p-4 md:p-5 min-w-0 break-words rounded-sm border border-lab-border">
          <div className="text-lab-muted font-mono text-xs uppercase mb-2">Lien Git Public</div>
          <div className="text-base md:text-xl font-bold text-lab-cyan mt-1"><a href="https://github.com/jeanniardJ" target="_blank" rel="noopener noreferrer" className="inline-flex items-center min-h-11">jeanniardJ</a></div>
          <div className="text-sm text-lab-text">GitHub ID (via API)</div>
        </div>
      </div>
    </section>
  );
}
