import React from 'react';
import { MailOpen, Send } from 'lucide-react';
import CopyEmail from './CopyEmail';

export default function Contact() {
  return (
    <section id="contact" className="max-w-2xl mx-auto pt-4 md:pt-16">
      <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-lab-primary border-b border-lab-primary/50 pb-4 mb-6 md:mb-10 flex items-center justify-center gap-3">
        <MailOpen className="shrink-0 w-6 h-6 md:w-8 md:h-8 text-lab-cyan" />
        <span className="glow-text-primary">ME CONTACTER</span>
      </h2>

      <CopyEmail />

      <form
        action="mailto:jonathan@jja-dev.fr"
        method="post"
        encType="text/plain"
        className="glass-panel border border-lab-border p-4 sm:p-8 rounded-sm space-y-6"
      >
        <div className="space-y-2">
          <label htmlFor="c-email" className="font-mono text-xs text-lab-primary block">
            Votre adresse e-mail
          </label>
          <input
            type="email"
            id="c-email"
            name="email"
            required
            placeholder=">> prenom.nom@entreprise.fr"
            className="w-full bg-black/50 border border-lab-border focus:border-lab-primary text-lab-terminal p-3 text-base md:text-sm rounded-sm outline-none transition-colors"
          />
        </div>

        <div className="space-y-2">
          <label htmlFor="c-subject" className="font-mono text-xs text-lab-primary block">
            Objet
          </label>
          <input
            type="text"
            id="c-subject"
            name="subject"
            required
            placeholder=">> Proposition de stage"
            className="w-full bg-black/50 border border-lab-border focus:border-lab-primary text-lab-terminal p-3 text-base md:text-sm rounded-sm outline-none transition-colors"
          />
        </div>

        <div className="space-y-2">
          <label htmlFor="c-body" className="font-mono text-xs text-lab-primary block">
            Message
          </label>
          <textarea
            id="c-body"
            name="body"
            rows={6}
            required
            placeholder=">> Votre message..."
            className="w-full bg-black/50 border border-lab-border focus:border-lab-primary text-lab-terminal p-3 text-base md:text-sm rounded-sm outline-none transition-colors resize-none"
          ></textarea>
        </div>

        <div className="pt-4">
          <button
            type="submit"
            className="w-full px-6 py-3 bg-lab-terminal text-black font-mono text-sm font-bold uppercase hover:bg-[#00e87d] transition-colors flex items-center justify-center gap-3 rounded-sm shadow-md shadow-lab-terminal/30"
          >
            <Send className="w-5 h-5" />
            ENVOYER LE MESSAGE
          </button>
          <p className="text-center text-lab-muted font-mono text-xs mt-3">
            Ce formulaire ouvre votre messagerie. Si rien ne se passe, utilisez l&apos;adresse ci-dessus.
          </p>
        </div>
      </form>
    </section>
  );
}
