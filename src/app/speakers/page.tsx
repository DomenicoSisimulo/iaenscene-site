import Link from 'next/link';
import Image from 'next/image';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import { ArrowLeft, ArrowRight, Mic, Calendar } from 'lucide-react';
import { ScrollReveal, StaggerContainer, StaggerItem } from '@/components/MotionElements';
import type { Speaker } from '@/types/database';

const speakerDirections = [
  { theme: 'Métiers du social', skills: 'Relations, solidarité, inclusion', profession: 'Sociologue, psychologue, médiateur, travailleur social' },
  { theme: 'Réseaux et technologie', skills: 'Internet, réseaux sociaux, interconnexion mondiale', profession: 'Ingénieur réseaux, data scientist, expert cybersécurité' },
  { theme: 'Environnement', skills: 'Écosystèmes, liens entre humains et nature', profession: 'Ingénieur environnemental, climatologue, urbaniste durable' },
  { theme: 'Sciences et interdisciplinarité', skills: 'Collaboration entre champs scientifiques', profession: 'Chercheur, ingénieur R&D, chef de projet scientifique' },
  { theme: 'Culture et communication', skills: 'Langue, art, circulation des idées', profession: 'Journaliste, communicant, traducteur, artiste' },
] as const;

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
  const hasSpeakers = speakers.length > 0;

  return (
    <div className="min-h-screen relative overflow-hidden">
      <Navigation />
      <main className="relative z-10 max-w-5xl mx-auto px-6 pb-24 pt-28">
        <ScrollReveal>
          <p className="page-eyebrow mb-5">Intervenants</p>
        </ScrollReveal>
        <ScrollReveal delay={0.1}>
          <h1 className="font-display font-light mb-6" style={{ fontSize: 'clamp(2.8rem, 7vw, 5.5rem)', lineHeight: 0.95, letterSpacing: '-0.025em' }}>
            Conférenciers
          </h1>
        </ScrollReveal>

        {hasSpeakers ? (
          <section className="mt-12">
            <ScrollReveal>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-8">
                {speakers.map((s) => (
                  <div key={s.id} className="text-center">
                    <div className="aspect-square relative overflow-hidden mb-4" style={{ background: '#191919', filter: 'grayscale(100%)' }}>
                      {s.image_url && <img src={s.image_url} alt={s.name} className="w-full h-full object-cover object-top" />}
                    </div>
                    <p className="font-bold text-white mb-0.5">{s.name}</p>
                    <p className="text-sm text-white/50 italic">{s.title}</p>
                  </div>
                ))}
              </div>
            </ScrollReveal>
          </section>
        ) : (
          <section className="mt-12 border-t border-white/10 pt-10">
            <ScrollReveal>
              <p className="text-white/50 leading-relaxed max-w-xl mb-10">
                Les conférenciers seront annoncés à partir de l&apos;automne 2026. Vous souhaitez proposer un intervenant ou participer ?
              </p>
              <div className="flex flex-wrap gap-4">
                <Link href="/contact?interest=speaker" className="btn-primary inline-flex items-center gap-2">
                  Proposer un intervenant <ArrowRight className="w-4 h-4" />
                </Link>
                <Link href="/contact" className="btn-outline inline-flex items-center gap-2">
                  Contacter l&apos;équipe
                </Link>
              </div>
            </ScrollReveal>
          </section>
        )}
      </main>
      <Footer />
    </div>
  );
}
