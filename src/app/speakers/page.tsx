import type { Metadata } from 'next';
import Link from 'next/link';
import Footer from '@/components/Footer';
import Loges from '@/components/Loges';
import Navigation from '@/components/Navigation';
import type { Speaker } from '@/types/database';

export const metadata: Metadata = { title: 'Conférenciers' };

async function getSpeakers(): Promise<Speaker[]> {
  try {
    const { createClient } = await import('@/lib/supabase/server');
    const supabase = await createClient();
    const { data } = await supabase
      .from('speakers')
      .select('*')
      .eq('is_published', true)
      .order('display_order');
    return (data ?? []) as Speaker[];
  } catch {
    return [];
  }
}

export default async function Speakers() {
  const speakers = await getSpeakers();

  return (
    <>
      <Navigation />
      <main className="page">
        <header className="entete">
          <h1>Conférenciers</h1>
          {speakers.length === 0 && (
            <p>Huit talks, dont un en duo. Les noms seront annoncés en janvier 2027.</p>
          )}
        </header>
        <div className="bloc bloc-suite">
          <Loges speakers={speakers} />
          <p className="note">
            Vous pensez à quelqu&rsquo;un pour une prochaine édition&nbsp;?{' '}
            <Link href="/contact?interest=speaker" className="lien">Écrivez-nous</Link>
          </p>
        </div>
      </main>
      <Footer />
    </>
  );
}
