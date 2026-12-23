import type { Metadata } from 'next';
import Footer from '@/components/Footer';
import Navigation from '@/components/Navigation';
import { createClient } from '@/lib/supabase/server';
import Portrait from './Portrait';

export const revalidate = 60;
export const metadata: Metadata = { title: 'Équipe' };

type Person = {
  name: string;
  role: string;
  photo: string;
  school?: string;
};

type Pole = {
  name: string;
  director: Person | null;
  members: Person[];
};

type TeamMemberRow = {
  id: string;
  name: string;
  role: string;
  school: string | null;
  pole: string | null;
  image_url: string | null;
  display_order: number;
  is_published: boolean;
};

function mapRowsToOrgChart(rows: TeamMemberRow[]): {
  leader: Person | null;
  poles: Pole[];
  activeMembers: Person[];
} {
  let leader: Person | null = null;
  const polesMap = new Map<string, Pole>();
  const activeMembers: Person[] = [];

  for (const row of rows) {
    const person: Person = {
      name: row.name,
      role: row.role,
      photo: row.image_url ?? '',
      school: row.school ?? undefined,
    };

    if (!row.pole) {
      leader = person;
      continue;
    }

    if (row.pole === 'Active Member') {
      activeMembers.push(person);
      continue;
    }

    if (!polesMap.has(row.pole)) {
      polesMap.set(row.pole, { name: row.pole, director: null, members: [] });
    }
    const pole = polesMap.get(row.pole)!;

    const roleLower = row.role.toLowerCase();
    const isDirector =
      roleLower.startsWith('head of') ||
      roleLower.endsWith('director') ||
      roleLower.endsWith('manager');

    if (isDirector && !pole.director) {
      pole.director = person;
    } else {
      pole.members.push(person);
    }
  }

  return { leader, poles: Array.from(polesMap.values()), activeMembers };
}

// Les pôles et les rôles sont saisis en anglais dans l'admin : on les affiche en français.
const EN_FRANCAIS: Record<string, string> = {
  'Speaker Relations': 'Conférenciers',
  'Technical': 'Technique',
  'Communications': 'Communication',
  'Partnerships': 'Partenariats',
  'Logistics': 'Logistique',
  'General Manager': 'Direction',
  'Head of Speaker Relations': 'Responsable',
  'Technical Director': 'Responsable',
  'Communications Director': 'Responsable',
  'Head of Partnerships': 'Responsable',
  'Logistics Director': 'Responsable',
  'Communications Lead': 'Coordination',
  'Communication & Secretary': 'Communication et secrétariat',
  'Hiring': 'Recrutement',
};
const fr = (texte: string) => EN_FRANCAIS[texte] ?? texte;

function Fiche({ person, pole }: { person: Person; pole?: string }) {
  const role = fr(person.role);
  return (
    <li className="fiche">
      <Portrait photo={person.photo} nom={person.name} />
      <h3>{person.name}</h3>
      {/* Le rôle n'est écrit que s'il dit autre chose que le nom du pôle. */}
      {role !== pole && <p className="fiche-role">{role}</p>}
      {person.school && <p>{person.school}</p>}
    </li>
  );
}

export default async function Team() {
  let rows: TeamMemberRow[] = [];
  try {
    const supabase = await createClient();
    const { data } = await supabase
      .from('team_members')
      .select('id, name, role, school, pole, image_url, display_order, is_published')
      .eq('is_published', true)
      .order('display_order');
    rows = (data ?? []) as TeamMemberRow[];
  } catch { rows = []; }
  const { leader, poles, activeMembers } = mapRowsToOrgChart(rows);

  return (
    <>
      <Navigation />
      <main className="page">
        <header className="entete">
          <h1>L&rsquo;équipe</h1>
          <p>
            TEDxIMT Paris est préparé par des élèves de plusieurs écoles du réseau des Mines et des Télécoms, répartis en
            pôles.
          </p>
        </header>

        {rows.length === 0 && <p className="note">L&rsquo;équipe sera bientôt présentée ici.</p>}

        {leader && (
          <ul className="rang rang-direction">
            <Fiche person={leader} />
          </ul>
        )}

        {poles.map((pole) => (
          <section key={pole.name} className="pole">
            <h2>{fr(pole.name)}</h2>
            <ul className="rang">
              {pole.director && <Fiche person={pole.director} pole={fr(pole.name)} />}
              {pole.members.map((m) => <Fiche key={m.name} person={m} pole={fr(pole.name)} />)}
            </ul>
          </section>
        ))}

        {activeMembers.length > 0 && (
          <section className="pole">
            <h2>Membres actifs</h2>
            <ul className="rang">
              {activeMembers.map((m) => <Fiche key={m.name} person={m} />)}
            </ul>
          </section>
        )}
      </main>
      <Footer />
    </>
  );
}
