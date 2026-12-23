import Link from 'next/link';
import type { ReactNode } from 'react';

const ONGLETS = [
  { id: 'journee', nom: 'La journée', suite: '', href: '/' },
  { id: 'hackathon', nom: 'Hackathon', suite: ' IA', href: '/hackathon' },
  { id: 'questions', nom: 'Questions', suite: '', href: '/questions' },
] as const;

// « suite » est la fin du nom, masquée sur téléphone pour que tout tienne sur une ligne.
// Barre du haut commune aux pages du site : les onglets, puis « action », le bouton de la page.
export default function Nav({ actif, action }: { actif: (typeof ONGLETS)[number]['id']; action: ReactNode }) {
  return (
    <nav className="barre">
      <div className="wrap onglets">
        {ONGLETS.map(({ id, nom, suite, href }) => (
          <Link key={id} href={href} aria-current={id === actif ? 'page' : undefined}>{nom}{suite && <span className="onglet-suite">{suite}</span>}</Link>
        ))}
        {action}
      </div>
    </nav>
  );
}
