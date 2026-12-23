import type { Metadata } from 'next';
import Footer from '@/components/Footer';
import Navigation from '@/components/Navigation';
import { EQUIPE } from '@/lib/equipe';
import Portrait from './Portrait';

export const metadata: Metadata = { title: 'Équipe' };

export default function Team() {
  return (
    <>
      <Navigation />
      <main className="page">
        <header className="ouverture ouverture-ligne">
          <h1>L&rsquo;équipe</h1>
          <p>TEDxIMT Paris est préparé par des élèves de plusieurs écoles du réseau des Mines et des Télécoms.</p>
        </header>
        <ul className="equipe">
          {EQUIPE.map((m) => (
            <li key={m.nom}>
              <Portrait photo={m.photo} nom={m.nom} />
              <h2>{m.nom}</h2>
              <p className="equipe-role">{m.role}</p>
              <p>{m.ecole}</p>
            </li>
          ))}
        </ul>
      </main>
      <Footer />
    </>
  );
}
