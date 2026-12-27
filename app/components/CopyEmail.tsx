'use client';

import React, { useState } from 'react';
import { Check, Copy } from 'lucide-react';

const EMAIL = 'jonathan@jja-dev.fr';

export default function CopyEmail() {
  const [status, setStatus] = useState<'idle' | 'copied' | 'failed'>('idle');

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setStatus('copied');
    } catch {
      setStatus('failed');
    }
    window.setTimeout(() => setStatus('idle'), 3000);
  };

  return (
    <div className="glass-panel rounded-sm p-4 mb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
      <div>
        <p className="text-sm text-lab-text">Écrivez-moi directement :</p>
        <a href={`mailto:${EMAIL}`} className="inline-flex items-center min-h-11 font-mono text-lab-terminal underline underline-offset-4 select-all">
          {EMAIL}
        </a>
      </div>
      <button
        type="button"
        onClick={copy}
        className="min-h-11 px-4 shrink-0 flex items-center justify-center gap-2 border border-lab-primary text-lab-primary font-mono text-sm rounded-sm hover:bg-lab-primary/10 transition-colors"
      >
        {status === 'copied' ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
        <span aria-live="polite">
          {status === 'copied' ? 'Adresse copiée' : status === 'failed' ? 'Copie impossible' : "Copier l'adresse"}
        </span>
      </button>
    </div>
  );
}
