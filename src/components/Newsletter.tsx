'use client';

import { useState } from 'react';
import { subscribeNewsletter } from '@/app/actions/newsletter';

export default function Newsletter() {
  const [email, setEmail] = useState('');
  const [etat, setEtat] = useState<'repos' | 'envoi' | 'fait' | 'erreur'>('repos');

  const envoyer = async (e: React.FormEvent) => {
    e.preventDefault();
    setEtat('envoi');
    try {
      const r = await subscribeNewsletter(email);
      setEtat(r.success ? 'fait' : 'erreur');
    } catch {
      setEtat('erreur');
    }
  };

  return (
    <div className="newsletter" id="annonces">
      <h2>Recevoir les annonces</h2>
      <p>Les conférenciers et le programme, par e-mail.</p>
      {etat === 'fait' ? (
        <p className="message" role="status">C&rsquo;est noté, vous êtes sur la liste.</p>
      ) : (
        <form onSubmit={envoyer} className="newsletter-form">
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="vous@exemple.fr"
            aria-label="Votre adresse e-mail"
            autoComplete="email"
          />
          <button type="submit" className="bouton" disabled={etat === 'envoi'}>
            {etat === 'envoi' ? 'Envoi…' : 'S’inscrire'}
          </button>
        </form>
      )}
      {etat === 'erreur' && (
        <p className="message message-erreur" role="alert">L&rsquo;inscription n&rsquo;est pas passée. Vérifiez l&rsquo;adresse et réessayez.</p>
      )}
    </div>
  );
}
