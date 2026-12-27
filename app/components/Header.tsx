"use client";
import React, { useState, useEffect } from 'react';
import { Menu, Terminal, X } from 'lucide-react';
import SecretTerminal from './SecretTerminal';

const NAV_ITEMS = [
  { id: 'welcome', label: 'ACCUEIL' },
  { id: 'formations', label: 'FORMATION' },
  { id: 'skills', label: 'COMPÉTENCES' },
  { id: 'methodology', label: 'MÉTHODE' },
  { id: 'projects', label: 'PROJETS' },
  { id: 'contact', label: 'CONTACT' },
];

export default function Header() {
  const [activeSection, setActiveSection] = useState('welcome');
  const [menuOpen, setMenuOpen] = useState(false);
  const [terminalOpen, setTerminalOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 100; // offset pour le header

      for (const { id: section } of NAV_ITEMS) {
        const element = document.getElementById(section);
        if (element) {
          const { offsetTop, offsetHeight } = element;
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [menuOpen]);

  const renderLinks = (linkClassName: string) =>
    NAV_ITEMS.map(({ id, label }, index) => (
      <a
        key={id}
        href={`#${id}`}
        onClick={() => setMenuOpen(false)}
        aria-current={activeSection === id ? 'location' : undefined}
        className={`hover:text-lab-primary transition-colors flex items-center gap-2 group ${linkClassName}`}
      >
        <span className={`transition-colors ${activeSection === id ? 'text-lab-cyan' : 'text-lab-muted lg:text-lab-border group-hover:text-lab-cyan'}`}>
          {String(index).padStart(2, '0')}.
        </span>
        {label}
      </a>
    ));

  return (
    <>
      <header className="fixed top-0 w-full z-40 bg-lab-panel/95 backdrop-blur border-b border-lab-border/50">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => {
                setMenuOpen(false);
                setTerminalOpen(true);
              }}
              aria-label="Ouvrir le terminal"
              className="group w-11 h-11 -m-1.5 shrink-0 flex items-center justify-center cursor-pointer"
            >
              <span className="w-8 h-8 bg-lab-primary/10 border border-lab-primary flex items-center justify-center transition-colors group-hover:bg-lab-terminal/20 group-hover:border-lab-terminal">
                <Terminal className="w-4 h-4 text-lab-primary group-hover:text-lab-terminal" />
              </span>
            </button>
            <div className="flex flex-col leading-none min-w-0">
              <span className="font-bold tracking-wide sm:tracking-widest text-white text-sm whitespace-nowrap">JONATHAN JEANNIARD</span>
              <span className="hidden sm:block lg:hidden xl:block text-[10px] text-lab-muted font-mono uppercase tracking-[0.2em] mt-1">OPERATOR CONSOLE // PORTFOLIO V4.2</span>
            </div>
          </div>

          <nav aria-label="Navigation principale" className="hidden lg:flex gap-5 xl:gap-6 text-xs font-mono text-lab-muted">
            {renderLinks('min-h-11')}
          </nav>

          <div className="flex items-center gap-3 shrink-0">
            <div className="hidden sm:flex lg:hidden xl:flex items-center gap-3 px-3 py-1.5 border border-lab-border bg-lab-panel rounded-sm">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-lab-terminal opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-lab-terminal"></span>
              </span>
              <span className="text-[10px] font-mono text-lab-terminal tracking-wider whitespace-nowrap">ONLINE / READY</span>
            </div>
            <button
              type="button"
              onClick={() => setMenuOpen((open) => !open)}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              aria-label={menuOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
              className="lg:hidden w-11 h-11 flex items-center justify-center border border-lab-border text-lab-primary rounded-sm"
            >
              {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {menuOpen && (
          <nav
            id="mobile-menu"
            aria-label="Navigation mobile"
            className="lg:hidden border-t border-lab-border/50 px-4 py-2 max-h-[calc(100dvh-4rem)] overflow-y-auto text-sm font-mono text-lab-text"
          >
            {renderLinks('min-h-12')}
          </nav>
        )}
      </header>
      {terminalOpen && <SecretTerminal onClose={() => setTerminalOpen(false)} />}
    </>
  );
}
