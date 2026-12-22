import Link from 'next/link';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import { ScrollReveal } from '@/components/MotionElements';
import { query } from '@/lib/db';
import type { FaqItem } from '@/types/database';
import FaqAccordion from './FaqAccordion';

export const revalidate = 60;

const FALLBACK_FAQS: Omit<FaqItem, 'id' | 'created_at' | 'updated_at'>[] = [
  { question: 'Qu\'est-ce que TEDx ?', answer: 'Dans l\'esprit des idées qui méritent d\'être partagées, TEDxIMT Paris est un événement TEDx organisé de manière indépendante. En savoir plus : ted.com/tedx', display_order: 0, is_published: true, category: null },
  { question: 'Quand et où a lieu l\'événement ?', answer: 'Le 1er mars 2027, au Théâtre de Paris, 15 rue Blanche, 75009 Paris. Accès : métro Trinité ou Saint-Lazare.', display_order: 1, is_published: true, category: null },
  { question: 'Comment obtenir un billet ?', answer: 'La billetterie ouvrira prochainement sur HelloAsso ; le lien sera publié ici et sur nos réseaux. Les places sont limitées.', display_order: 2, is_published: true, category: null },
  { question: 'En quelle langue sont les talks ?', answer: 'La langue des talks et les modalités de sous-titrage seront confirmées prochainement.', display_order: 3, is_published: true, category: null },
  { question: 'Combien de temps dure l\'événement ?', answer: 'TEDxIMT Paris est une soirée de talks, avec un entracte et un temps d\'échange à la fin.', display_order: 4, is_published: true, category: null },
  { question: 'Puis-je proposer un intervenant ?', answer: 'La programmation 2027 est en cours de finalisation. Écrivez-nous à contact@tedximtparis.com pour une prochaine édition.', display_order: 5, is_published: true, category: null },
  { question: 'Les talks seront-ils enregistrés ?', answer: 'Oui. Les talks sont filmés et proposés à la publication sur la chaîne YouTube officielle TEDx.', display_order: 6, is_published: true, category: null },
];

async function getFaqs(): Promise<FaqItem[]> {
  try {
    const data = await query<FaqItem>(
      `SELECT * FROM faq_items WHERE is_published = true ORDER BY display_order, created_at`
    );
    if (data && data.length > 0) return data;
  } catch { /* fall through */ }
  return FALLBACK_FAQS.map((f, i) => ({ ...f, id: String(i), created_at: '', updated_at: '' }));
}

export default async function FaqPage() {
  const faqs = await getFaqs();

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
            Questions fréquentes
          </h1>
        </ScrollReveal>

        {hasCategories ? (
          Object.entries(grouped).map(([category, items]) => (
            <section key={category} className="mb-12">
              {category && <p className="page-eyebrow mb-6">{category}</p>}
              <FaqAccordion items={items} />
            </section>
          ))
        ) : (
          <FaqAccordion items={faqs} />
        )}

        <div className="mt-16 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-start sm:items-center gap-4">
          <p className="text-white/55">Une autre question ?</p>
          <Link href="/contact" className="btn-primary inline-flex items-center gap-2 shrink-0">
            Nous contacter <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </main>

      <Footer />
    </div>
  );
}
