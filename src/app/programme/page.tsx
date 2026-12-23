import type { Metadata } from 'next';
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
        <article className="affiche">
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
            <p className="affiche-texte">
              Huit talks, dont un en duo, un entracte et un temps d&rsquo;échange à la fin. Les noms des conférenciers et les
              titres des talks seront annoncés en janvier 2027.
            </p>
          )}
          <Link href="/register" className="bouton">Réserver ma place</Link>
        </article>
      </main>
      <Footer />
    </>
  );
}
