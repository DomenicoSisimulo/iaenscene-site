'use client';

import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import { ScrollReveal } from '@/components/MotionElements';
import { useT } from '@/contexts/LanguageContext';
import type { FaqItem } from '@/types/database';
import FaqAccordion from './FaqAccordion';

export default function FaqContent({ faqs }: { faqs: FaqItem[] }) {
  const t = useT();

  const grouped = faqs.reduce<Record<string, FaqItem[]>>((acc, item) => {
    const key = item.category ?? '';
    acc[key] = [...(acc[key] ?? []), item];
    return acc;
  }, {});

  const hasCategories = Object.keys(grouped).some(k => k !== '');

  return (
    <div className="min-h-screen relative overflow-hidden">
      <Navigation />
      <main className="relative z-10 max-w-3xl mx-auto px-6 pb-24 pt-28">
        <ScrollReveal>
          <p className="page-eyebrow mb-5">FAQ</p>
        </ScrollReveal>
        <ScrollReveal delay={0.1}>
          <h1 className="font-display font-light mb-12" style={{ fontSize: 'clamp(2.8rem, 7vw, 5.5rem)', lineHeight: 0.95, letterSpacing: '-0.025em' }}>
            {t('Questions fréquentes', 'Frequently asked questions')}
          </h1>
        </ScrollReveal>

        {hasCategories ? (
          Object.entries(grouped).map(([category, items]) => (
            <section key={category} className="mb-12">
              {category && (
                <ScrollReveal>
                  <p className="page-eyebrow mb-6">{category}</p>
                </ScrollReveal>
              )}
              <FaqAccordion items={items} />
            </section>
          ))
        ) : (
          <ScrollReveal>
            <FaqAccordion items={faqs} />
          </ScrollReveal>
        )}

        <ScrollReveal>
          <div className="mt-16 pt-10" style={{ borderTop: '1px solid rgba(255,255,255,0.08)' }}>
            <p className="text-white/50 mb-6">
              {t('Une autre question ?', 'Another question?')}
            </p>
            <Link href="/contact" className="btn-outline inline-flex items-center gap-2">
              {t('Nous contacter', 'Contact us')} <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </ScrollReveal>
      </main>
      <Footer />
    </div>
  );
}
