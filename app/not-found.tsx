import type { Metadata } from "next";
import Link from "next/link";
import { FolderGit2, Home } from "lucide-react";

export const metadata: Metadata = {
  title: "Page introuvable | Jonathan Jeanniard",
  description: "Cette page n'existe pas ou a été déplacée.",
  alternates: { canonical: null },
};

export default function NotFound() {
  return (
    <main className="min-h-dvh flex items-center justify-center px-4 py-12 relative z-10">
      <div className="w-full max-w-xl glass-panel border border-lab-border rounded-sm p-5 sm:p-8">
        <p className="font-mono text-sm text-lab-terminal">
          <span className="text-lab-cyan">$</span> cd page-demandee
        </p>
        <p className="font-mono text-sm text-lab-muted mt-1">
          cd: aucun fichier ou dossier de ce type
        </p>

        <h1 className="mt-8 font-extrabold text-white">
          <span className="block text-7xl sm:text-8xl font-mono text-lab-primary glow-text-primary">404</span>
          <span className="block mt-3 text-2xl sm:text-3xl">Page introuvable</span>
        </h1>
        <p className="mt-4 text-lab-text">
          Cette page n&apos;existe pas ou a été déplacée. Mon parcours, mes projets et mes coordonnées sont sur la page d&apos;accueil.
        </p>

        <div className="mt-8 flex flex-col sm:flex-row gap-3 font-mono text-sm font-bold">
          <Link
            href="/"
            className="min-h-12 px-5 flex items-center justify-center gap-3 bg-lab-terminal text-black rounded-sm hover:bg-[#00e87d] transition-colors"
          >
            <Home className="w-4 h-4" /> Retour à l&apos;accueil
          </Link>
          <Link
            href="/#projects"
            className="min-h-12 px-5 flex items-center justify-center gap-3 border border-lab-primary text-lab-primary rounded-sm hover:bg-lab-primary/10 transition-colors"
          >
            <FolderGit2 className="w-4 h-4" /> Voir mes projets
          </Link>
        </div>
      </div>
    </main>
  );
}
