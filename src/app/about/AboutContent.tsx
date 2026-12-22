'use client';

import Link from 'next/link';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import { ScrollReveal } from '@/components/MotionElements';
import { useT } from '@/contexts/LanguageContext';

const objectives = {
  fr: [
    { num: '01', title: 'Inspirer', text: 'Partager des idées audacieuses qui suscitent la curiosité, la réflexion et l\'envie d\'agir.' },
    { num: '02', title: 'Connecter', text: 'Tisser des liens entre élèves, chercheurs et professionnels, d\'une école à l\'autre.' },
    { num: '03', title: 'Collaborer', text: 'Encourager les projets communs entre les élèves des différentes écoles.' },
  ],
  en: [
    { num: '01', title: 'Inspire', text: 'Sharing bold ideas that spark curiosity, reflection and the desire to act.' },
    { num: '02', title: 'Connect', text: 'Building connections between students, researchers and professionals, from one school to another.' },
    { num: '03', title: 'Collaborate', text: 'Encouraging joint projects between students from different schools.' },
  ],
};

const ABOUT_TEXT = {
  fr: "TEDxIMT Paris est un événement TEDx organisé de manière indépendante par des élèves issus des écoles du réseau des Mines et des Télécoms. Pour sa première édition, il réunit étudiants, chercheurs, ingénieurs, artistes et entrepreneurs autour d'idées qui méritent d'être partagées.\n\nNotre thème 2027, What Connects Us, explore les fils invisibles qui nous relient : entre individus, disciplines, cultures et générations. À une époque de connectivité sans précédent, nous sommes paradoxalement plus isolés que jamais.\n\nL'événement est porté par l'Union des élèves de l'IMT, association étudiante loi 1901.",
  en: "TEDxIMT Paris is an independently organized TEDx event by students from the Mines and Telecoms schools network. For its first edition, it brings together students, researchers, engineers, artists and entrepreneurs around ideas worth sharing.\n\nOur 2027 theme, What Connects Us, explores the threads that connect us: between individuals, disciplines, cultures and generations. In an age of unprecedented connectivity, we are paradoxically more isolated than ever.\n\nThe event is led by the Union des élèves de l'IMT, a registered student association (loi 1901).",
};

export default function AboutContent({ aboutText: _aboutText }: { aboutText: string }) {
  const t = useT();
  const objs = t('fr', 'en') === 'fr' ? objectives.fr : objectives.en;
  const aboutText = t(ABOUT_TEXT.fr, ABOUT_TEXT.en);

  return (
    <div className="min-h-screen relative overflow-hidden">
      <Navigation />
      <main className="relative z-10 max-w-5xl mx-auto px-4 md:px-6 pb-24 pt-28">
        <div className="mb-20">
          <div className="flex items-center gap-3 mb-6">
            <div style={{ width: '1.5rem', height: '1px', background: 'var(--amber)' }} />
            <span className="eyebrow" style={{ color: 'var(--amber)' }}>{t('À propos', 'About')}</span>
          </div>
          <h1 className="font-display font-light mb-6" style={{ fontSize: 'clamp(2.8rem, 7vw, 5.5rem)', lineHeight: 0.95, letterSpacing: '-0.025em', color: 'var(--off-white)' }}>
            {t('Le projet', 'The project')}
          </h1>
          <p className="text-lg leading-relaxed" style={{ color: 'var(--grey-400)', maxWidth: '38rem' }}>
            {t(
              'TEDxIMT Paris par les chiffres, les objectifs et l\'équipe qui le prépare.',
              'TEDxIMT Paris: the people, the goals, and how we work.'
            )}
          </p>
        </div>

        <ScrollReveal>
          <div className="mb-16 p-8 md:p-12" style={{ background: 'var(--amber-muted)', border: '1px solid var(--amber-dim)' }}>
            <p className="text-lg leading-relaxed whitespace-pre-line" style={{ color: 'var(--grey-300)' }}>{aboutText}</p>
          </div>
        </ScrollReveal>

        <ScrollReveal>
          <h2 className="font-display font-light mb-10" style={{ fontSize: 'clamp(1.5rem, 3vw, 2.2rem)', color: 'var(--off-white)' }}>
            {t('Nos objectifs', 'Our goals')}
          </h2>
          <div className="grid gap-8 md:grid-cols-3">
            {objs.map(({ num, title, text }) => (
              <div key={num} className="flex flex-col gap-3">
                <span className="font-label text-[0.65rem] tracking-[0.2em]" style={{ color: 'var(--grey-700)' }}>{num}</span>
                <h3 className="font-display font-medium text-xl" style={{ color: 'var(--off-white)' }}>{title}</h3>
                <p style={{ color: 'var(--grey-500)', lineHeight: 1.65, fontSize: '0.9rem' }}>{text}</p>
              </div>
            ))}
          </div>
        </ScrollReveal>

        <ScrollReveal>
          <div className="mt-16 pt-12" style={{ borderTop: '1px solid var(--border-subtle)' }}>
            <Link href="/contact" className="btn-outline inline-flex items-center gap-2">
              {t('Nous contacter', 'Contact us')}
            </Link>
          </div>
        </ScrollReveal>
      </main>
      <Footer />
    </div>
  );
}
