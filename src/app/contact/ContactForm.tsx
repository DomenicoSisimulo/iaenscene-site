'use client';

import { useEffect, useState } from 'react';
import { submitContact } from '@/app/actions/contact';

const VIDE = { name: '', email: '', subject: '', message: '', interest: '' };

export default function ContactForm() {
  const [champs, setChamps] = useState(VIDE);
  const [envoi, setEnvoi] = useState(false);
  const [envoye, setEnvoye] = useState(false);
  const [erreur, setErreur] = useState('');

  // /contact?interest=speaker présélectionne le sujet.
  useEffect(() => {
    const interest = new URLSearchParams(window.location.search).get('interest');
    if (interest) setChamps((c) => ({ ...c, interest }));
  }, []);

  const changer = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setChamps((c) => ({ ...c, [name]: value }));
  };

  const envoyer = async (e: React.FormEvent) => {
    e.preventDefault();
    setEnvoi(true);
    setErreur('');
    const r = await submitContact({ ...champs, interest: champs.interest || undefined });
    setEnvoi(false);
    if (r.success) setEnvoye(true);
    else setErreur(r.error);
  };

  if (envoye) {
    return (
      <div className="reponse" role="status">
        <h2>Message envoyé</h2>
        <p>Merci, nous vous répondons dans les meilleurs délais.</p>
        <button type="button" className="lien" onClick={() => { setEnvoye(false); setChamps(VIDE); }}>
          Écrire un autre message
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={envoyer} className="formulaire">
      <div className="champ">
        <label htmlFor="name">Nom complet</label>
        <input type="text" id="name" name="name" required value={champs.name} onChange={changer} autoComplete="name" />
      </div>
      <div className="champ">
        <label htmlFor="email">E-mail</label>
        <input type="email" id="email" name="email" required value={champs.email} onChange={changer} autoComplete="email" />
      </div>
      <div className="champ">
        <label htmlFor="interest">Sujet <span>(facultatif)</span></label>
        <select id="interest" name="interest" value={champs.interest} onChange={changer}>
          <option value="">Choisir</option>
          <option value="general">Information générale</option>
          <option value="speaker">Conférencier</option>
          <option value="team">Rejoindre l&rsquo;équipe</option>
          <option value="media">Presse</option>
          <option value="other">Autre</option>
        </select>
      </div>
      <div className="champ">
        <label htmlFor="subject">Objet</label>
        <input type="text" id="subject" name="subject" required value={champs.subject} onChange={changer} />
      </div>
      <div className="champ champ-large">
        <label htmlFor="message">Message</label>
        <textarea id="message" name="message" required rows={6} value={champs.message} onChange={changer} />
      </div>
      {erreur && <p className="message message-erreur champ-large" role="alert">{erreur}</p>}
      <button type="submit" className="bouton" disabled={envoi}>{envoi ? 'Envoi…' : 'Envoyer'}</button>
    </form>
  );
}
