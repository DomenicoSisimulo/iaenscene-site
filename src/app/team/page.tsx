import type { Metadata } from 'next';
import Footer from '@/components/Footer';
import Navigation from '@/components/Navigation';
import { createClient } from '@/lib/supabase/server';
import Portrait from './Portrait';
import { portraitDetoure } from './portraits';

export const revalidate = 60;
export const metadata: Metadata = { title: 'Équipe' };

type TeamMemberRow = {
  id: string;
  name: string;
  role: string;
  school: string | null;
  image_url: string | null;
  display_order: number;
};

// Les rôles sont saisis en anglais dans l'admin : on les affiche en français.
const EN_FRANCAIS: Record<string, string> = {
  'General Manager': 'Direction',
  'Head of Speaker Relations': 'Responsable conférenciers',
  'Speaker Relations': 'Conférenciers',
  'Hiring': 'Recrutement',
  'Technical Director': 'Responsable technique',
  'Communications Director': 'Responsable communication',
  'Communications Lead': 'Communication',
  'Communications': 'Communication',
  'Communication & Secretary': 'Communication et secrétariat',
  'Head of Partnerships': 'Responsable partenariats',
  'Partnerships': 'Partenariats',
  'Logistics Director': 'Responsable logistique',
  'Logistics': 'Logistique',
  'IMT Alès': 'IMT Mines Alès',
};
const fr = (texte: string) => EN_FRANCAIS[texte] ?? texte;

export default async function Team() {
  let membres: TeamMemberRow[] = [];
  try {
    const supabase = await createClient();
    const { data } = await supabase
      .from('team_members')
      .select('id, name, role, school, image_url, display_order')
      .eq('is_published', true)
      .order('display_order');
    membres = (data ?? []) as TeamMemberRow[];
  } catch { /* sans base de données, la page garde son titre et son message */ }

  return (
    <>
      <Navigation />
      <main className="page">
        <header className="entete">
          <h1>L&rsquo;équipe</h1>
          <p>TEDxIMT Paris est préparé par des élèves de plusieurs écoles du réseau des Mines et des Télécoms.</p>
        </header>

        {membres.length === 0 ? (
          <p className="note">L&rsquo;équipe sera bientôt présentée ici.</p>
        ) : (
          <ul className="equipe">
            {membres.map((m) => (
              <li key={m.id}>
                <Portrait detoure={portraitDetoure(m.name)} photo={m.image_url ?? ''} nom={m.name} />
                <h2>{m.name}</h2>
                <p className="equipe-role">{fr(m.role)}</p>
                {m.school && <p>{fr(m.school)}</p>}
              </li>
            ))}
          </ul>
        )}
      </main>
      <Footer />
    </>
  );
}
