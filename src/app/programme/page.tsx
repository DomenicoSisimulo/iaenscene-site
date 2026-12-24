import type { Metadata } from 'next';
import { Fragment } from 'react';
import Link from 'next/link';
import DateFr from '@/components/DateFr';
import Footer from '@/components/Footer';
import Navigation from '@/components/Navigation';
import { query } from '@/lib/db';
import { EVENEMENT } from '@/lib/evenement';
import type { ProgrammeSession } from '@/types/database';

export const revalidate = 60;
export const metadata: Metadata = { title: 'Programme' };

/*
 * Le déroulé enregistré dans l'admin n'est pas encore le bon : il reste caché.
 * Une fois la soirée à jour dans l'admin, passer cette valeur à true pour l'imprimer sur l'affiche.
 */
const DEROULE_PUBLIC = false;

/* En attendant l'annonce, chaque nom est caché par un morceau de velours : une ligne par talk, deux morceaux pour le duo (largeurs en rem). */
const NOMS_CACHES = [[11], [14.5], [9.5], [13], [7.5, 9], [12], [15.5], [10.5]];

async function getSettings(): Promise<Record<string, string>> {
  try {
    const rows = await query<{ key: string; value: string }>(
      `SELECT key, value FROM site_settings WHERE key IN ('event_date_display', 'event_venue')`
    );
    return Object.fromEntries(rows.map((s) => [s.key, s.value ?? '']));
  } catch { return {}; }
}

async function getSessions(): Promise<ProgrammeSession[]> {
  if (!DEROULE_PUBLIC) return [];
  try {
    const rows = await query<ProgrammeSession>(
      `SELECT * FROM programme_sessions WHERE is_published = true ORDER BY display_order, time`
    );
    return rows.filter((s) => (s.section ?? 'TEDx') === 'TEDx');
  } catch { return []; }
}

export default async function ProgrammePage() {
  const [sessions, settings] = await Promise.all([getSessions(), getSettings()]);
  const date = settings['event_date_display'] || EVENEMENT.date;
  const lieu = settings['event_venue'] || EVENEMENT.lieu;

  return (
    <>
      <Navigation />
      <main className="fond-velours">
        <article className="affiche livret">
          <div className="feuillet">
          <p className="affiche-lieu">{lieu}</p>
          <h1>Programme</h1>
          <hr />
          <p className="affiche-nom">{EVENEMENT.nom}</p>
          <p className="affiche-theme">What Connects Us</p>
          <p className="affiche-date">
            {EVENEMENT.jour} <DateFr>{date}</DateFr>
          </p>
          <p className="affiche-heure">{EVENEMENT.horaires}</p>
          <hr />
          <Link href="/register" className="bouton">Réserver ma place</Link>
          </div>
          <div className="feuillet">
          {sessions.length > 0 ? (
            <ol className="affiche-deroule">
              {sessions.map((s) => (
                <li key={s.id}>
                  <span>{s.time}</span>
                  <div>
                    <strong>{s.title}</strong>
                    {s.description && <p>{s.description}</p>}
                  </div>
                </li>
              ))}
            </ol>
          ) : (
            <>
              <h2>Huit talks</h2>
              <p>dont un en duo</p>
              <ol className="affiche-noms" aria-label="Les conférenciers, encore cachés">
                {NOMS_CACHES.map((noms, i) => (
                  <li key={i}>
                    {noms.map((largeur, k) => (
                      <Fragment key={k}>
                        {k > 0 && 'et'}
                        <span style={{ width: `${largeur}rem` }} />
                      </Fragment>
                    ))}
                  </li>
                ))}
              </ol>
              <p className="affiche-question">Qui montera sur scène, et dans quel ordre&nbsp;?</p>
              <p className="affiche-reponse">Réponse en janvier 2027</p>
              <Link href="/contact#annonces" className="lien">Être prévenu de l&rsquo;annonce</Link>
              <hr />
              <p>Avec un entracte, et un temps d&rsquo;échange pour finir la soirée.</p>
            </>
          )}
          </div>
        </article>
      </main>
      <Footer />
    </>
  );
}
