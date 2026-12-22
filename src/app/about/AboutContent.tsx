'use client';

import type { ReactNode } from 'react';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import { ScrollReveal } from '@/components/MotionElements';
import { useT } from '@/contexts/LanguageContext';

const ABOUT_TEXT = {
  fr: [
    "TEDxIMT Paris est un événement TEDx organisé de manière indépendante par des élèves issus des écoles du réseau des Mines et des Télécoms. Pour sa première édition, il réunit étudiants, chercheurs, ingénieurs, artistes et entrepreneurs autour d'idées qui méritent d'être partagées.",
    "Notre thème 2027, What Connects Us, explore les fils invisibles qui nous relient : entre individus, disciplines, cultures et générations. À une époque de connectivité sans précédent, nous sommes paradoxalement plus isolés que jamais.",
    "L'événement est porté par l'Union des élèves de l'IMT, association étudiante loi 1901.",
  ],
  en: [
    'TEDxIMT Paris is an independently organized TEDx event run by students from schools in the Mines and Télécoms network. For its first edition, it brings together students, researchers, engineers, artists and entrepreneurs around ideas worth sharing.',
    'Our 2027 theme, What Connects Us, explores the invisible threads that connect us: between individuals, disciplines, cultures and generations. In an age of unprecedented connectivity, we are paradoxically more isolated than ever.',
    'The legal entity behind the event is the Union des élèves de l\'IMT, a non-profit student association (loi 1901).',
  ],
};

const MISSION_TEXT = {
  fr: [
    "Nous voulons que les idées circulent d'une école à l'autre, et bien au-delà. Avec ce TEDx, nous souhaitons offrir une scène à celles et ceux qui pensent différemment, repoussent les limites et imaginent un avenir plus durable, plus solidaire et plus créatif.",
    'Nous espérons créer un espace où étudiants, chercheurs, entrepreneurs et citoyens partagent des idées, apprennent les uns des autres et agissent ensemble face aux défis qui nous attendent.',
  ],
  en: [
    'We want ideas to travel from one school to another, and far beyond. With this TEDx, we want to give a stage to people who think differently, push boundaries and imagine a more sustainable, more supportive and more creative future.',
    'We hope to create a space where students, researchers, entrepreneurs and citizens share ideas, learn from one another and act together on the challenges ahead.',
  ],
};

const OBJECTIVES = {
  fr: [
    { num: '01', title: 'Inspirer', text: "Partager des idées audacieuses qui suscitent la curiosité, la réflexion et l'envie d'agir." },
    { num: '02', title: 'Connecter', text: "Tisser des liens entre élèves, chercheurs et professionnels, d'une école à l'autre." },
    { num: '03', title: 'Collaborer', text: 'Encourager les projets communs entre les élèves des différentes écoles.' },
  ],
  en: [
    { num: '01', title: 'Inspire', text: 'Sharing bold ideas that spark curiosity, reflection and the desire to act.' },
    { num: '02', title: 'Connect', text: 'Building connections between students, researchers and professionals, from one school to another.' },
    { num: '03', title: 'Collaborate', text: 'Encouraging joint projects between students from different schools.' },
  ],
};

const TED_TEXT = {
  fr: [
    'TED est né en Californie en 1984 avec un objectif simple : diffuser des idées puissantes. Il est devenu un mouvement mondial autour de la devise Ideas worth spreading.',
    "En 2009, TED a lancé le programme TEDx pour permettre à des communautés locales d'organiser des événements indépendants fidèles à l'esprit TED. Aujourd'hui, des milliers d'événements TEDx se tiennent chaque année dans plus de 100 pays et offrent une tribune à quiconque souhaite partager une idée.",
  ],
  en: [
    'TED was born in California in 1984 with a simple goal: spreading powerful ideas. It has grown into a global movement around the motto Ideas worth spreading.',
    'In 2009, TED launched the TEDx program so that local communities could organize independent events true to the spirit of TED. Today, thousands of TEDx events take place every year in more than 100 countries, giving a stage to anyone with an idea to share.',
  ],
};

function SplitSection({ eyebrow, title, children }: { eyebrow?: string; title: string; children: ReactNode }) {
  return (
    <section className="mb-16">
      <ScrollReveal>
        <div className="border-t border-white/10 pt-10">
          {eyebrow && <p className="page-eyebrow mb-6">{eyebrow}</p>}
          <div className="grid md:grid-cols-[1fr_1.8fr] gap-10">
            <div>
              <h2 className="font-display font-light leading-snug">{title}</h2>
            </div>
            <div className="text-white/60 leading-relaxed space-y-4">{children}</div>
          </div>
        </div>
      </ScrollReveal>
    </section>
  );
}

export default function AboutContent() {
  const t = useT();
  const lang = t('fr', 'en') as 'fr' | 'en';

  return (
    <div className="min-h-screen relative overflow-hidden">
      <Navigation />

      <div className="relative z-10 max-w-5xl mx-auto px-4 md:px-6 py-6" />

      <main className="relative z-10 max-w-5xl mx-auto px-4 md:px-6 pb-24">
        {/* Header */}
        <div className="mb-20 pt-4">
          <div className="flex items-center gap-3 mb-6">
            <div style={{ width: '1.5rem', height: '1px', background: 'var(--amber)' }} />
            <span className="eyebrow" style={{ color: 'var(--amber)' }}>{t('À propos', 'About')}</span>
          </div>
          <h1 className="font-display font-light mb-6" style={{ fontSize: 'clamp(2.8rem, 7vw, 5.5rem)', lineHeight: 0.95, letterSpacing: '-0.025em', color: 'var(--off-white)' }}>
            {t('Le projet', 'The project')}
          </h1>
          <p className="text-lg leading-relaxed" style={{ color: 'var(--grey-400)', maxWidth: '38rem' }}>
            {t(
              "Ce qu'est TEDxIMT Paris, ce qui nous anime et le cadre TEDx dans lequel il s'inscrit.",
              'What TEDxIMT Paris is, what drives us, and the TEDx framework behind it.'
            )}
          </p>
        </div>

        {/* Our story */}
        <SplitSection eyebrow={t('Notre histoire', 'Our story')} title={t("D'où vient ce projet", 'Where this project comes from')}>
          {ABOUT_TEXT[lang].map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </SplitSection>

        {/* Mission */}
        <SplitSection eyebrow={t('Mission', 'Mission')} title={t('Ce que nous voulons accomplir', 'What we want to achieve')}>
          {MISSION_TEXT[lang].map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </SplitSection>

        {/* Objectives */}
        <section className="mb-16">
          <ScrollReveal>
            <div className="border-t border-white/10 pt-10">
              <p className="page-eyebrow mb-8">{t('Objectifs', 'Goals')}</p>
              <div className="grid md:grid-cols-3 gap-0">
                {OBJECTIVES[lang].map((obj, i) => (
                  <div key={obj.num} style={{
                    paddingLeft: i > 0 ? 'clamp(1.5rem, 3vw, 2.5rem)' : 0,
                    paddingRight: i < 2 ? 'clamp(1.5rem, 3vw, 2.5rem)' : 0,
                    paddingTop: '1rem',
                    paddingBottom: '1rem',
                    borderLeft: i > 0 ? '1px solid var(--border-subtle)' : 'none',
                  }}>
                    <div style={{ width: '1.5rem', height: '1px', background: 'var(--amber)', marginBottom: '1.5rem' }} />
                    <h3 className="font-display font-light mb-3" style={{ fontSize: '1.375rem', color: 'var(--off-white)', letterSpacing: '-0.01em' }}>{obj.title}</h3>
                    <p className="text-sm leading-relaxed" style={{ color: 'var(--grey-500)' }}>{obj.text}</p>
                  </div>
                ))}
              </div>
            </div>
          </ScrollReveal>
        </section>

        {/* TED history */}
        <SplitSection eyebrow={t('Le format TED', 'The TED format')} title={t('Une histoire qui commence en 1984', 'A story that began in 1984')}>
          {TED_TEXT[lang].map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
          <p>
            <a href="https://www.ted.com/tedx" target="_blank" rel="noopener noreferrer" className="underline underline-offset-4 hover:text-white">
              {t('En savoir plus sur le programme TEDx', 'Learn more about the TEDx program')}
            </a>
          </p>
        </SplitSection>

        {/* License */}
        <SplitSection title={t('Licence TEDx', 'TEDx license')}>
          <p>
            {t(
              "TEDxIMT Paris est organisé de manière indépendante, sous une licence accordée par TED. Cette licence fixe le format, les valeurs et les règles qui font vivre l'esprit Ideas worth spreading.",
              'TEDxIMT Paris is independently organized under a license from TED. The license sets the format, values and rules that keep the spirit of Ideas worth spreading alive.'
            )}
          </p>
        </SplitSection>

        <ScrollReveal>
          <div className="border-t border-white/10 pt-8">
            <Link href="/contact" className="btn-primary inline-flex items-center gap-2">
              {t("Rejoindre l'aventure", 'Join the adventure')}
              <ArrowLeft className="w-4 h-4 rotate-180" />
            </Link>
          </div>
        </ScrollReveal>
      </main>

      <Footer />
    </div>
  );
}
