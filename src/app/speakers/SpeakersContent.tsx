'use client';

import Link from 'next/link';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import { ArrowRight } from 'lucide-react';
import { ScrollReveal } from '@/components/MotionElements';
import { useT } from '@/contexts/LanguageContext';
import type { Speaker } from '@/types/database';

export default function SpeakersContent({ speakers }: { speakers: Speaker[] }) {
  const t = useT();

  return (
    <div className="min-h-screen relative overflow-hidden">
      <Navigation />
      <main className="relative z-10 max-w-5xl mx-auto px-6 pb-24 pt-28">
        <ScrollReveal>
          <p className="page-eyebrow mb-5">{t('Intervenants', 'Speakers')}</p>
        </ScrollReveal>
        <ScrollReveal delay={0.1}>
          <h1 className="font-display font-light mb-6" style={{ fontSize: 'clamp(2.8rem, 7vw, 5.5rem)', lineHeight: 0.95, letterSpacing: '-0.025em' }}>
            {t('Conférenciers', 'Speakers')}
          </h1>
        </ScrollReveal>

        {speakers.length > 0 ? (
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
                {t(
                  'Les conférenciers seront annoncés à partir de l\'automne 2026. Vous souhaitez proposer un intervenant ou participer ?',
                  'Speakers will be announced from autumn 2026. Would you like to suggest a speaker or get involved?'
                )}
              </p>
              <div className="flex flex-wrap gap-4">
                <Link href="/contact?interest=speaker" className="btn-primary inline-flex items-center gap-2">
                  {t('Proposer un intervenant', 'Suggest a speaker')} <ArrowRight className="w-4 h-4" />
                </Link>
                <Link href="/contact" className="btn-outline inline-flex items-center gap-2">
                  {t('Contacter l\'équipe', 'Contact the team')}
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
