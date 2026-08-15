import { createClient } from '@/lib/supabase/server';
import Footer from '@/components/Footer';
import HomeClient from './HomeClient';
import type { Speaker } from '@/types/database';

export const revalidate = 60;

const FALLBACK = { settings: {}, speakers: [] as Speaker[] };
const timeout = (ms: number) => new Promise<never>((_, reject) => setTimeout(() => reject(new Error('timeout')), ms));

async function getPageData(): Promise<{ settings: Record<string, string>; speakers: Speaker[] }> {
  try {
    const supabase = await createClient();
    const result = await Promise.race([
      Promise.all([
        supabase.from('site_settings').select('key, value'),
        supabase.from('speakers').select('*').eq('is_published', true).order('display_order').limit(4),
      ]),
      timeout(3000),
    ]);
    const [{ data: settingsData }, { data: speakersData }] = result;
    const settings = Object.fromEntries((settingsData ?? []).map(s => [s.key, s.value ?? '']));
    return { settings, speakers: speakersData ?? [] };
  } catch {
    return FALLBACK;
  }
}

export default async function HomePage() {
  const { settings, speakers } = await getPageData();
  return (
    <>
      <HomeClient settings={settings} speakers={speakers} />
      <Footer />
    </>
  );
}
