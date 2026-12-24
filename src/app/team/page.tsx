import type { Metadata } from 'next';
import Footer from '@/components/Footer';
import Navigation from '@/components/Navigation';
import { POLES } from '@/lib/equipe';
import Portrait from './Portrait';

export const metadata: Metadata = { title: 'Équipe' };

export default function Team() {
  return (
    <>
      <Navigation />
      <main className="page">
        <header className="entete">
          <h1>L&rsquo;équipe</h1>
        </header>
        <div className="equipe">
          {POLES.map((pole) => (
            <section key={pole.nom} style={{ '--n': pole.membres.length } as React.CSSProperties}>
              <h2>{pole.nom}</h2>
              <ul>
                {pole.membres.map((m) => (
                  <li key={m.nom}>
                    <Portrait photo={m.photo} nom={m.nom} />
                    <h3>{m.nom}</h3>
                    {m.role && <p className="equipe-role">{m.role}</p>}
                    <p>{m.ecole}</p>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </main>
      <Footer />
    </>
  );
}
