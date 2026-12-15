import React from 'react';
import { Send, Briefcase } from 'lucide-react';

export default function Welcome() {
  return (
    <section id="welcome" className="min-h-[60vh] flex items-center justify-center text-center mb-24">
      <div className="max-w-4xl">
        <div className="font-mono text-xl md:text-2xl text-lab-terminal mb-6">
          <span className="inline-block text-lab-cyan">$</span>
          <span className="text-white">ACCESS GRANTED TO J.JEANNIARD_PROFILE.EXE</span>
        </div>

        <h1 className="text-5xl sm:text-7xl font-extrabold text-white leading-tight md:leading-snug">
          <span className="glow-text-primary block tracking-wider">Développeur Full Stack</span>
          <span className="text-lab-muted text-xl md:text-3xl font-mono block mt-4">// Jonathan Jeanniard — Concepteur Développeur d&apos;Applications en formation</span>
        </h1>

        <p className="mt-8 text-lg text-lab-text max-w-2xl mx-auto">
          Curieux et autodidacte, je suis développeur Full Stack (C# / .NET, PHP / Symfony, JavaScript / React), avec une approche orientée qualité, sécurité et performance. Mon parcours, de technicien réseau à développeur, me confère une vision globale de l'écosystème IT. Je cherche à comprendre avant de coder et à faire simple avant de faire compliqué.
        </p>

        <div className="mt-10 glass-panel border border-lab-terminal/60 rounded-sm p-6 text-left max-w-2xl mx-auto">
          <h2 className="font-mono text-lab-terminal text-sm uppercase mb-3 flex items-center gap-2">
            <Briefcase className="w-4 h-4" /> Recherche de stage
          </h2>
          <ul className="space-y-2 text-lab-text">
            <li><span className="text-lab-cyan">&gt;</span> Stage conventionné de <strong className="text-white">janvier à juin 2027</strong>, puis du <strong className="text-white">3 janvier au 24 mars 2028</strong></li>
            <li><span className="text-lab-cyan">&gt;</span> Formation Concepteur Développeur d&apos;Applications (niveau 6, bac+3) à l&apos;ESRP de Millau</li>
            <li><span className="text-lab-cyan">&gt;</span> Toulouse / Montauban — sur site ou hybride</li>
            <li><span className="text-lab-cyan">&gt;</span> Objectif : poursuivre en alternance (licence informatique, puis diplôme d&apos;ingénieur)</li>
          </ul>
        </div>

        <a href="#contact" className="mt-10 inline-flex items-center gap-3 px-6 py-3 bg-lab-terminal text-black font-mono text-sm font-bold uppercase hover:bg-[#00e87d] transition-colors rounded-sm shadow-xl shadow-lab-terminal/20">
          <Send className="w-4 h-4" /> TRANSMETTRE UN MESSAGE
        </a>
      </div>
    </section>
  );
}
