import Link from 'next/link';
import type { ReactNode } from 'react';

const ONGLETS = [
  { id: 'journee', nom: 'La journée', href: '/' },
  { id: 'hackathon', nom: 'Hackathon IA', href: '/hackathon' },
  { id: 'questions', nom: 'Questions', href: '/questions' },
] as const;

// Barre du haut commune aux pages du site. « action » est le bouton de droite.
export default function Nav({ actif, action }: { actif: (typeof ONGLETS)[number]['id']; action: ReactNode }) {
  return (
    <nav className="barre">
      <div className="wrap barre-ligne">
        <Link href="/" className="barre-titre">Journée de l&rsquo;IA et de l&rsquo;innovation</Link>
        <div className="onglets">
          {ONGLETS.map(({ id, nom, href }) => (
            <Link key={id} href={href} aria-current={id === actif ? 'page' : undefined}>{nom}</Link>
          ))}
        </div>
        {action}
      </div>
    </nav>
  );
}
