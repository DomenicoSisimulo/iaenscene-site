import type { Metadata } from 'next';
import Link from 'next/link';
import Footer from '@/components/Footer';
import Navigation from '@/components/Navigation';
import { query } from '@/lib/db';
import type { FaqItem } from '@/types/database';
import FaqAccordion from './FaqAccordion';

export const revalidate = 60;
export const metadata: Metadata = { title: 'Questions' };

const FALLBACK_FAQS: Omit<FaqItem, 'id' | 'created_at' | 'updated_at'>[] = [
  { question: 'Qu’est-ce que TEDx ?', answer: 'Dans l’esprit des idées qui méritent d’être partagées, TEDxIMT Paris est un événement TEDx organisé de manière indépendante. En savoir plus : ted.com/tedx', display_order: 0, is_published: true, category: null },
  { question: 'Quand et où a lieu l’événement ?', answer: 'Le 1er mars 2027, au Théâtre de Paris, 15 rue Blanche, 75009 Paris. Accès : métro Trinité ou Saint-Lazare.', display_order: 1, is_published: true, category: null },
  { question: 'Comment obtenir un billet ?', answer: 'Remplissez le formulaire de la page Réserver. Les places sont limitées : nous confirmons chaque inscription par e-mail.', display_order: 2, is_published: true, category: null },
  { question: 'En quelle langue sont les talks ?', answer: 'La langue des talks et les modalités de sous-titrage seront confirmées prochainement.', display_order: 3, is_published: true, category: null },
  { question: 'Combien de temps dure l’événement ?', answer: 'La soirée se tient de 19 h à 22 h, avec un entracte et un temps d’échange à la fin.', display_order: 4, is_published: true, category: null },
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
    <>
      <Navigation />
      <main className="page">
        <div className="partage">
          <header>
            <h1>Vos questions</h1>
            <p>
              Une autre question&nbsp;? <Link href="/contact" className="lien">Écrivez-nous</Link>
            </p>
          </header>
          <div>
            {hasCategories
              ? Object.entries(grouped).map(([category, items]) => (
                  <section key={category}>
                    {category && <h2>{category}</h2>}
                    <FaqAccordion items={items} />
                  </section>
                ))
              : <FaqAccordion items={faqs} />}
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
