'use client';

import { useState } from 'react';
import Link from 'next/link';
import { submitRegistration } from '@/app/actions/registration';

export default function RegisterForm() {
  const [champs, setChamps] = useState({ name: '', email: '', institution: '', role: '', motivation: '' });
  const [envoi, setEnvoi] = useState(false);
  const [envoye, setEnvoye] = useState(false);
  const [erreur, setErreur] = useState('');

  const changer = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setChamps((c) => ({ ...c, [name]: value }));
  };

  const envoyer = async (e: React.FormEvent) => {
    e.preventDefault();
    setEnvoi(true);
    setErreur('');
    const r = await submitRegistration({
      name: champs.name,
      email: champs.email,
      institution: champs.institution || undefined,
      role: champs.role || undefined,
      motivation: champs.motivation || undefined,
    });
    setEnvoi(false);
    if (r.success) setEnvoye(true);
    else setErreur(r.error);
  };

  if (envoye) {
    return (
      <div className="reponse" role="status">
        <h2>Demande enregistrée</h2>
        <p>
          Merci {champs.name}. Nous vous écrirons à {champs.email} dès que votre place sera confirmée.
        </p>
        <Link href="/" className="lien">Revenir à l&rsquo;accueil</Link>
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
        <label htmlFor="institution">École ou organisation <span>(facultatif)</span></label>
        <input type="text" id="institution" name="institution" value={champs.institution} onChange={changer} autoComplete="organization" />
      </div>
      <div className="champ">
        <label htmlFor="role">Vous êtes <span>(facultatif)</span></label>
        <input type="text" id="role" name="role" value={champs.role} onChange={changer} placeholder="Élève, chercheuse, ingénieur…" />
      </div>
      <div className="champ champ-large">
        <label htmlFor="motivation">Ce qui vous donne envie de venir <span>(facultatif)</span></label>
        <textarea id="motivation" name="motivation" rows={4} maxLength={1000} value={champs.motivation} onChange={changer} />
      </div>
      {erreur && <p className="message message-erreur champ-large" role="alert">{erreur}</p>}
      <button type="submit" className="bouton" disabled={envoi}>{envoi ? 'Envoi…' : 'Réserver ma place'}</button>
      <p className="mention">
        Les places sont limitées et confirmées par e-mail. Votre nom et votre adresse servent uniquement à gérer votre
        inscription.
      </p>
    </form>
  );
}
