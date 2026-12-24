import { query } from '@/lib/db';
import Footer from '@/components/Footer';
import HomeContent from './HomeContent';
import type { Speaker } from '@/types/database';

export const revalidate = 60;

const FALLBACK = { settings: {}, speakers: [] as Speaker[] };

async function getPageData(): Promise<{ settings: Record<string, string>; speakers: Speaker[] }> {
  try {
    const [settingsRows, speakersRows] = await Promise.all([
      query<{ key: string; value: string }>(`SELECT key, value FROM site_settings`),
      query<Speaker>(`SELECT * FROM speakers WHERE is_published = true ORDER BY display_order LIMIT 4`),
    ]);
    const settings = Object.fromEntries(settingsRows.map(s => [s.key, s.value ?? '']));
    return { settings, speakers: speakersRows };
  } catch {
    return FALLBACK;
  }
}

export default async function HomePage() {
  const { settings, speakers } = await getPageData();
  return (
    <>
      <HomeContent settings={settings} speakers={speakers} />
      <Footer />
    </>
  );
}
