'use client';

import Image from 'next/image';
import { useT } from '@/contexts/LanguageContext';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import { Mail, ArrowRight, Check, MapPin } from 'lucide-react';

/* ─── TIMELINE DATA ─────────────────────────────────────── */

const TIMELINE = {
  fr: [
    { time: '09h30 – 15h00', label: 'Espace Entreprises & Networking B2B', desc: 'Échanges entre pairs et rendez-vous ciblés dans le Grand Foyer du Théâtre de Paris.', highlight: false },
    { time: '15h00 – 17h00', label: 'Tables Rondes sur Grande Scène', desc: 'Débat IA réunissant Didier Gaultier (Orange) et les partenaires tech. En parallèle : coaching pitch hackathon.', highlight: true },
    { time: '17h00 – 18h30', label: 'Finale du Hackathon IA & Remise des Prix', desc: 'Délibération du Jury avec vos experts tech. Démonstrations sur la grande scène, remise des prix devant 1 100 participants.', highlight: true },
    { time: '19h00 – 20h30', label: 'Conférence TEDxIMT Paris', desc: 'Talks inspirants sur la grande scène — plateau d\'exception (Orange, ANFR, VINCI, Collège de France, CNRS).', highlight: false },
    { time: '20h30 – 22h00', label: "Temps d'échange de Clôture", desc: 'Réception festive avec les speakers, décideurs et délégations. Networking privilégié dans le Grand Foyer.', highlight: false },
  ],
  en: [
    { time: '09:30 – 15:00', label: 'Business Area & B2B Networking', desc: 'Peer exchanges and targeted meetings in the Grand Foyer of the Théâtre de Paris.', highlight: false },
    { time: '15:00 – 17:00', label: 'AI Round Tables on Main Stage', desc: 'AI debate bringing together Didier Gaultier (Orange) and tech partners. In parallel: hackathon coaching pitches.', highlight: true },
    { time: '17:00 – 18:30', label: 'AI Hackathon Finale & Prize-giving', desc: 'Jury deliberation with your tech experts. Demos on the main stage, prize ceremony before 1,100 attendees.', highlight: true },
    { time: '19:00 – 20:30', label: 'TEDxIMT Paris Conference', desc: 'Inspiring talks on the main stage, exceptional lineup (Orange, ANFR, VINCI, Collège de France, CNRS).', highlight: false },
    { time: '20:30 – 22:00', label: 'Networking time', desc: 'Festive reception with speakers, decision-makers and delegations. Privileged networking in the Grand Foyer.', highlight: false },
  ],
};

/* ─── COMPONENT ─────────────────────────────────────────── */

export default function DevContent() {
  const t = useT();
  const lang = t('fr', 'en') as 'fr' | 'en';
  const timeline = TIMELINE[lang];

  return (
    <div className="min-h-screen" style={{ background: '#000', color: '#fff' }}>
      <Navigation />

      {/* ── HERO ──────────────────────────────────────────── */}
      <section className="relative overflow-hidden" style={{ minHeight: '95dvh', display: 'flex', flexDirection: 'column', justifyContent: 'flex-end' }}>
        <div className="absolute inset-0" aria-hidden>
          <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: 'url(https://i.imgur.com/jWYW67W.jpeg)' }} />
          <div className="absolute inset-0" style={{ background: 'linear-gradient(to bottom, rgba(0,0,0,0.6) 0%, rgba(0,0,0,0.25) 35%, rgba(0,0,0,0.85) 75%, #000 100%)' }} />
        </div>

        <div className="relative z-10 max-w-6xl mx-auto px-6 md:px-12 pb-16 pt-32 w-full">
          <div className="mb-8 flex flex-wrap gap-3">
            <div className="inline-flex items-center gap-2 px-3 py-1.5" style={{ border: '1px solid rgba(235,0,40,0.4)', background: 'rgba(235,0,40,0.08)' }}>
              <span className="w-1.5 h-1.5 rounded-full" style={{ background: 'var(--ted-red)' }} />
              <span className="font-label text-[0.6rem] tracking-[0.22em] uppercase" style={{ color: 'var(--ted-red)' }}>
                {t('Dossier de Partenariat · Lundi 1er mars 2027', 'Partnership Proposal · Monday 1 March 2027')}
              </span>
            </div>
            <div className="inline-flex items-center gap-2 px-3 py-1.5" style={{ border: '1px solid rgba(201,168,124,0.3)', background: 'rgba(201,168,124,0.06)' }}>
              <span className="font-label text-[0.6rem] tracking-[0.2em] uppercase" style={{ color: 'var(--amber)' }}>
                {t('Format Délégation Conférence B2B', 'B2B Conference Delegation Format')}
              </span>
            </div>
          </div>

          <h1 className="font-display font-light mb-6" style={{ fontSize: 'clamp(3.2rem, 10vw, 7.5rem)', lineHeight: 0.88, letterSpacing: '-0.03em', color: 'var(--off-white)' }}>
            {t('Journée', 'AI &')}<br />
            <em style={{ color: 'var(--ted-red)', fontStyle: 'italic' }}>{t('IA &', 'Innovation')}</em><br />
            {t('Innovation', 'Day')}
          </h1>

          <p className="mb-10 text-lg" style={{ color: 'rgba(255,255,255,0.65)', maxWidth: '34rem', lineHeight: 1.6 }}>
            {t(
              'Une tribune d\'exception au cœur de l\'écosystème technologique — Théâtre de Paris, privatisé de 9h30 à 22h.',
              'An exceptional platform at the heart of the tech ecosystem — Théâtre de Paris, private venue from 9:30am to 10pm.'
            )}
          </p>

          <div className="flex flex-wrap gap-8">
            {[
              { num: '1 100', label: t('places · Grande Salle', 'seats · Grand Theatre') },
              { num: '', label: t('Élèves ingénieurs des écoles du réseau des Mines et des Télécoms et d\'IP Paris', 'Engineering students from the Mines and Telecoms network and IP Paris') },
              { num: '', label: t('Hackathon IA : format et places à confirmer', 'AI Hackathon: format and seats to be confirmed') },
            ].map(({ num, label }) => (
              <div key={num} className="flex items-baseline gap-3" style={{ borderLeft: '2px solid var(--ted-red)', paddingLeft: '1rem' }}>
                <span className="font-display font-light" style={{ fontSize: 'clamp(1.75rem, 4vw, 2.5rem)', lineHeight: 1, color: 'var(--off-white)' }}>{num}</span>
                <span className="text-xs" style={{ color: 'var(--grey-500)', maxWidth: '8rem', lineHeight: 1.35 }}>{label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── PARTENAIRE CONFIRMÉ ───────────────────────────── */}
      <section style={{ background: 'var(--grey-900)', borderTop: '1px solid rgba(255,255,255,0.06)', borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
        <div className="max-w-6xl mx-auto px-6 md:px-12 py-8 flex flex-col sm:flex-row items-center gap-6 sm:gap-10 flex-wrap">
          <div>
            <span className="font-label text-[0.6rem] tracking-[0.2em] uppercase block mb-2" style={{ color: 'var(--grey-700)' }}>
              {t('Partenaire confirmé', 'Confirmed partner')}
            </span>
            <span className="font-display font-semibold" style={{ fontSize: '1.5rem', color: '#FF7900' }}>Orange</span>
          </div>
          <div className="hidden sm:block w-px h-10" style={{ background: 'rgba(255,255,255,0.08)' }} />
          <div className="flex items-center gap-2">
            <MapPin className="w-3.5 h-3.5" style={{ color: 'var(--grey-600)' }} />
            <span className="text-sm" style={{ color: 'var(--grey-500)' }}>15 rue Blanche, Paris 9e · {t('Métro Trinité / Saint-Lazare', 'Metro Trinité / Saint-Lazare')}</span>
          </div>
        </div>
      </section>

      {/* ── 3 BÉNÉFICES ───────────────────────────────────── */}
      <section className="max-w-6xl mx-auto px-6 md:px-12 py-20 md:py-28">
        <p className="font-label text-[0.65rem] tracking-[0.2em] uppercase mb-4" style={{ color: 'var(--amber)' }}>
          {t('Pourquoi participer', 'Why join')}
        </p>
        <h2 className="font-display font-light mb-14" style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)', lineHeight: 1, letterSpacing: '-0.025em', color: 'var(--off-white)' }}>
          {t('Trois bénéfices concrets', 'Three concrete benefits')}
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              num: '01',
              title: t('Leadership & visibilité', 'Leadership & visibility'),
              desc: t(
                'Prendre la parole sur la grande scène du Théâtre de Paris aux côtés d\'Orange (angle Intelligent Industry).',
                'Speak on the Théâtre de Paris main stage alongside Orange (Intelligent Industry angle).'
              ),
              accent: 'var(--ted-red)',
            },
            {
              num: '02',
              title: t('Accès aux talents IA', 'Access to AI talent'),
              desc: t(
                'Rencontrer, coacher, challenger et repérer des élèves-ingénieurs spécialisés en IA & Data — >50% M2 et doctorants.',
                'Meet, coach, challenge and identify engineering students specialised in AI & Data — >50% Master\'s and PhDs.'
              ),
              accent: 'var(--amber)',
            },
            {
              num: '03',
              title: t('Networking exécutif', 'Executive networking'),
              desc: t(
                'Échanger avec les dirigeants et experts présents (Orange, acteurs tech & conseil) sans contrainte logistique de stand.',
                'Exchange with executives and experts on site (Orange, tech & consulting) — no stand logistics.'
              ),
              accent: 'rgba(255,255,255,0.4)',
            },
          ].map(({ num, title, desc, accent }) => (
            <div key={num} className="p-8" style={{ border: '1px solid rgba(255,255,255,0.07)', background: 'rgba(255,255,255,0.02)' }}>
              <span className="font-label text-[0.6rem] tracking-[0.2em] block mb-6" style={{ color: accent }}>{num}</span>
              <h3 className="font-display font-medium mb-4" style={{ fontSize: '1.2rem', color: 'var(--off-white)', lineHeight: 1.2 }}>{title}</h3>
              <p style={{ fontSize: '0.875rem', color: 'var(--grey-500)', lineHeight: 1.65 }}>{desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── PROGRAMME ─────────────────────────────────────── */}
      <section style={{ background: 'var(--grey-900)', borderTop: '1px solid rgba(255,255,255,0.05)' }}>
        <div className="max-w-6xl mx-auto px-6 md:px-12 py-20 md:py-28">
          <p className="font-label text-[0.65rem] tracking-[0.2em] uppercase mb-4" style={{ color: 'var(--amber)' }}>
            {t('Programme · 1er mars 2027', 'Programme · 1 March 2027')}
          </p>
          <h2 className="font-display font-light mb-14" style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)', lineHeight: 1, letterSpacing: '-0.025em', color: 'var(--off-white)' }}>
            {t('9h30 → 22h00 · Théâtre de Paris', '9:30am → 10pm · Théâtre de Paris')}
          </h2>

          <div className="relative">
            {/* Ligne verticale */}
            <div className="absolute hidden md:block" style={{ left: '6.5rem', top: '1.25rem', bottom: '1.25rem', width: '1px', background: 'rgba(255,255,255,0.07)' }} />

            {timeline.map(({ time, label, desc, highlight }, i) => (
              <div
                key={i}
                className="flex gap-6 md:gap-8 py-6 items-start"
                style={{ borderBottom: i < timeline.length - 1 ? '1px solid rgba(255,255,255,0.05)' : 'none' }}
              >
                {/* Time */}
                <div className="shrink-0 w-24 text-right hidden md:block pt-1">
                  <span className="font-label text-[0.6rem] leading-tight block" style={{ color: highlight ? 'var(--ted-red)' : 'var(--grey-700)' }}>{time}</span>
                </div>

                {/* Dot marker — simple, pas d'icône */}
                <div className="shrink-0 hidden md:flex items-center justify-center relative z-10" style={{ width: '0.75rem', height: '0.75rem', marginTop: '0.4rem' }}>
                  <div style={{
                    width: highlight ? '0.75rem' : '0.5rem',
                    height: highlight ? '0.75rem' : '0.5rem',
                    borderRadius: '50%',
                    background: highlight ? 'var(--ted-red)' : 'rgba(255,255,255,0.2)',
                    boxShadow: highlight ? '0 0 8px rgba(235,0,40,0.5)' : 'none',
                  }} />
                </div>

                <div className="flex-1">
                  <div className="md:hidden mb-1">
                    <span className="font-label text-[0.6rem]" style={{ color: 'var(--grey-700)' }}>{time}</span>
                  </div>
                  <p className="font-display font-medium mb-1.5" style={{ fontSize: '1.05rem', color: highlight ? 'var(--off-white)' : 'var(--grey-300)', lineHeight: 1.3 }}>
                    {label}
                  </p>
                  <p style={{ fontSize: '0.85rem', color: 'var(--grey-600)', lineHeight: 1.6 }}>{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── SPEAKERS : Didier Gaultier confirmé + autres floutés ── */}
      <section className="max-w-6xl mx-auto px-6 md:px-12 py-20 md:py-28">
        <p className="font-label text-[0.65rem] tracking-[0.2em] uppercase mb-4" style={{ color: 'var(--amber)' }}>
          {t('Table Ronde IA · Grande Scène · 15h00 – 17h00', 'AI Round Table · Main Stage · 3:00 – 5:00pm')}
        </p>
        <h2 className="font-display font-light mb-14" style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)', lineHeight: 1, letterSpacing: '-0.025em', color: 'var(--off-white)' }}>
          {t('Un siège sur la grande scène', 'A seat on the main stage')}
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          {/* Didier Gaultier — confirmé, visible */}
          <div className="md:col-span-1 p-5" style={{ border: '1px solid rgba(235,0,40,0.3)', background: 'rgba(235,0,40,0.04)' }}>
            <span className="font-label text-[0.5rem] tracking-[0.2em] uppercase px-2 py-0.5 inline-block mb-4" style={{ background: 'rgba(235,0,40,0.15)', color: 'var(--ted-red)' }}>
              {t('Confirmé', 'Confirmed')}
            </span>
            <p className="font-display font-semibold mb-1" style={{ fontSize: '1rem', color: 'var(--off-white)' }}>Didier Gaultier</p>
            <p style={{ fontSize: '0.78rem', color: '#FF7900', lineHeight: 1.4, marginBottom: '0.25rem' }}>
              {t('Head of Innovation & AI, Orange', 'Head of Innovation & AI, Orange')}
            </p>
            <p style={{ fontSize: '0.72rem', color: 'var(--grey-500)' }}>Orange</p>
          </div>

          {/* Votre siège */}
          <div className="md:col-span-1 p-5" style={{ border: '1px solid rgba(201,168,124,0.25)', background: 'rgba(201,168,124,0.03)', borderStyle: 'dashed' }}>
            <span className="font-label text-[0.5rem] tracking-[0.2em] uppercase px-2 py-0.5 inline-block mb-4" style={{ background: 'rgba(201,168,124,0.1)', color: 'var(--amber)' }}>
              {t('Siège disponible', 'Available seat')}
            </span>
            <p className="font-display font-medium mb-1" style={{ fontSize: '0.95rem', color: 'var(--amber)' }}>
              {t('Votre intervenant', 'Your speaker')}
            </p>
            <p style={{ fontSize: '0.75rem', color: 'var(--grey-600)', lineHeight: 1.5 }}>
              {t('Executive / VP / Principal · angle Intelligent Industry & IA', 'Executive / VP / Principal · Intelligent Industry & AI angle')}
            </p>
          </div>

          {/* 8 autres speakers — floutés */}
          {Array.from({ length: 2 }).map((_, i) => (
            <div key={i} className="md:col-span-1 p-5 relative overflow-hidden" style={{ border: '1px solid rgba(255,255,255,0.06)', background: 'rgba(255,255,255,0.02)' }}>
              <div style={{ filter: 'blur(5px)', userSelect: 'none', pointerEvents: 'none' }}>
                <span className="font-label text-[0.5rem] tracking-[0.2em] uppercase px-2 py-0.5 inline-block mb-4" style={{ background: 'rgba(255,255,255,0.08)', color: 'var(--grey-600)' }}>
                  Confirmé
                </span>
                <p className="font-display font-semibold mb-1" style={{ fontSize: '1rem', color: 'var(--off-white)' }}>
                  {i === 0 ? 'Michel Combot' : 'Isabelle Spiegel'}
                </p>
                <p style={{ fontSize: '0.78rem', color: 'var(--grey-400)', lineHeight: 1.4, marginBottom: '0.25rem' }}>
                  {i === 0 ? 'Directeur Général Adjoint' : 'VP Environnement & Comex'}
                </p>
                <p style={{ fontSize: '0.72rem', color: 'var(--grey-600)' }}>
                  {i === 0 ? 'ANFR' : 'VINCI'}
                </p>
              </div>
            </div>
          ))}
        </div>

        <p className="mt-5 text-sm" style={{ color: 'var(--grey-600)' }}>
          {t(
            '+ 7 autres speakers confirmés, programme complet révélé en janvier 2027.',
            '+ 7 other confirmed speakers, full programme revealed in January 2027.'
          )}
        </p>
      </section>

      {/* ── OFFRES ────────────────────────────────────────── */}
      <section style={{ background: 'var(--grey-900)', borderTop: '1px solid rgba(255,255,255,0.05)' }}>
        <div className="max-w-6xl mx-auto px-6 md:px-12 py-20 md:py-28">
          <p className="font-label text-[0.65rem] tracking-[0.2em] uppercase mb-4" style={{ color: 'var(--amber)' }}>
            {t('Offres de partenariat', 'Partnership offers')}
          </p>
          <h2 className="font-display font-light mb-4" style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)', lineHeight: 1, letterSpacing: '-0.025em', color: 'var(--off-white)' }}>
            {t('Trois formats', 'Three formats')}
          </h2>
          <p className="mb-14 text-sm" style={{ color: 'var(--grey-600)' }}>
            {t('Zéro contrainte logistique · Facturation sur budget Practice ou Business Development (Asso 1901)', 'Zero logistics constraint · Invoiced on Practice or Business Development budget (non-profit Asso 1901)')}
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">

            {/* Offre 0 — 500€ Découverte */}
            <div className="p-7" style={{ border: '1px solid rgba(255,255,255,0.08)', background: 'rgba(255,255,255,0.02)' }}>
              <span className="font-label text-[0.55rem] tracking-[0.2em] uppercase px-2 py-1 mb-6 inline-block" style={{ background: 'rgba(255,255,255,0.05)', color: 'var(--grey-600)' }}>
                {t('Accès découverte', 'Discovery access')}
              </span>
              <p className="font-label text-[0.6rem] tracking-[0.2em] uppercase mb-3" style={{ color: 'var(--grey-700)' }}>
                {t('Table Ronde & TEDx', 'Round Table & TEDx')}
              </p>
              <div className="flex items-baseline gap-2 mb-1">
                <span className="font-display font-light" style={{ fontSize: 'clamp(2rem, 5vw, 3rem)', lineHeight: 1, color: 'var(--off-white)' }}>500 €</span>
                <span className="text-sm" style={{ color: 'var(--grey-600)' }}>{t('TVA non applicable (art. 293 B du CGI)', 'VAT not applicable (art. 293 B CGI)')}</span>
              </div>
              <p className="mb-7 text-xs" style={{ color: 'var(--grey-700)' }}>
                {t('Par personne', 'Per person')}
              </p>
              <div className="flex flex-col gap-2.5">
                {(lang === 'fr' ? [
                  'Table Ronde IA en spectateur (15h – 17h)',
                  '1 place soirée TEDxIMT Paris (19h – 20h30)',
                  "Temps d'échange de clôture (20h30 – 22h)",
                  'Networking dans le Grand Foyer',
                ] : [
                  'AI Round Table as attendee (3 – 5pm)',
                  '1 seat at TEDxIMT Paris evening (7 – 8:30pm)',
                  'Networking time (8:30 – 10pm)',
                  'Networking in the Grand Foyer',
                ]).map((item) => (
                  <div key={item} className="flex gap-2.5">
                    <Check className="w-3 h-3 shrink-0 mt-0.5" style={{ color: 'var(--grey-600)' }} />
                    <span style={{ fontSize: '0.8rem', color: 'var(--grey-500)', lineHeight: 1.5 }}>{item}</span>
                  </div>
                ))}
              </div>
              <div className="mt-6 pt-5" style={{ borderTop: '1px solid rgba(255,255,255,0.06)' }}>
                <p className="font-label text-[0.55rem] tracking-[0.15em] uppercase mb-1.5" style={{ color: 'var(--grey-700)' }}>
                  {t('Pour qui', 'For whom')}
                </p>
                <p style={{ fontSize: '0.78rem', color: 'var(--grey-600)', lineHeight: 1.5 }}>
                  {t(
                    'Décideur ou expert IA souhaitant découvrir l\'écosystème et rencontrer les acteurs de la journée.',
                    'Decision-maker or AI expert wishing to discover the ecosystem and meet the day\'s players.'
                  )}
                </p>
              </div>
            </div>

            {/* Offre 1 — 5 000€ */}
            <div className="p-7" style={{ border: '1px solid rgba(255,255,255,0.1)', background: 'rgba(255,255,255,0.03)' }}>
              <span className="font-label text-[0.55rem] tracking-[0.2em] uppercase px-2 py-1 mb-6 inline-block" style={{ background: 'rgba(255,255,255,0.06)', color: 'var(--grey-500)' }}>
                {t('Format Essentiel', 'Essential Format')}
              </span>
              <p className="font-label text-[0.6rem] tracking-[0.2em] uppercase mb-3" style={{ color: 'var(--grey-600)' }}>
                {t('Scène & Innovation', 'Stage & Innovation')}
              </p>
              <div className="flex items-baseline gap-2 mb-1">
                <span className="font-display font-light" style={{ fontSize: 'clamp(2rem, 5vw, 3rem)', lineHeight: 1, color: 'var(--off-white)' }}>5 000 €</span>
                <span className="text-sm" style={{ color: 'var(--grey-600)' }}>{t('TVA non applicable (art. 293 B du CGI)', 'VAT not applicable (art. 293 B CGI)')}</span>
              </div>
              <p className="mb-7 text-xs" style={{ color: 'var(--grey-700)' }}>
                {t('3 à 6 pers. en rotation libre', '3 to 6 people, free rotation')}
              </p>
              <div className="flex flex-col gap-2.5">
                {(lang === 'fr' ? [
                  ['Grande Scène (15h–17h)', '1 siège Table Ronde IA aux côtés d\'Orange'],
                  ['Hackathon IA (17h)', 'Coaching pitch + 1 siège au Jury officiel'],
                  ['Espace B2B', 'Accès libre + mises en relation ciblées'],
                  ["Média & Temps d'échange", "Pack photos HD, places TEDx & temps d'échange"],
                ] : [
                  ['Main Stage (3–5pm)', '1 seat at AI Round Table alongside Orange'],
                  ['AI Hackathon (5pm)', 'Coaching pitch + 1 seat on official Jury'],
                  ['B2B Space', 'Open access + targeted introductions'],
                  ['Media & Networking', 'HD photo pack, TEDx seats & networking time'],
                ]).map(([label, detail]) => (
                  <div key={label} className="flex gap-2.5">
                    <Check className="w-3 h-3 shrink-0 mt-0.5" style={{ color: 'var(--grey-600)' }} />
                    <div>
                      <span className="font-label text-[0.6rem] uppercase tracking-[0.08em]" style={{ color: 'var(--grey-500)' }}>{label}</span>
                      <span style={{ color: 'var(--grey-600)', fontSize: '0.75rem' }}> : {detail}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Offre 2 — 7 000€ */}
            <div className="p-7 relative" style={{ border: '1px solid rgba(235,0,40,0.3)', background: 'rgba(235,0,40,0.03)' }}>
              <div className="absolute top-0 right-0 px-3 py-1.5" style={{ background: 'var(--ted-red)' }}>
                <span className="font-label text-[0.5rem] tracking-[0.18em] uppercase text-white">{t('Visibilité max.', 'Max visibility')}</span>
              </div>
              <span className="font-label text-[0.55rem] tracking-[0.2em] uppercase px-2 py-1 mb-6 inline-block" style={{ background: 'rgba(235,0,40,0.1)', color: 'rgba(235,0,40,0.8)' }}>
                {t('Partenaire Phare', 'Anchor Partner')}
              </span>
              <p className="font-label text-[0.6rem] tracking-[0.2em] uppercase mb-3" style={{ color: 'rgba(235,0,40,0.7)' }}>
                {t('Partenaire Phare', 'Anchor Partner')}
              </p>
              <div className="flex items-baseline gap-2 mb-1">
                <span className="font-display font-light" style={{ fontSize: 'clamp(2rem, 5vw, 3rem)', lineHeight: 1, color: 'var(--off-white)' }}>7 000 €</span>
                <span className="text-sm" style={{ color: 'var(--grey-600)' }}>{t('TVA non applicable (art. 293 B du CGI)', 'VAT not applicable (art. 293 B CGI)')}</span>
              </div>
              <p className="mb-7 text-xs" style={{ color: 'var(--grey-700)' }}>
                {t('Jusqu\'à 8–10 pers., couverture étendue', 'Up to 8–10 people, extended coverage')}
              </p>
              <div className="flex flex-col gap-2.5">
                {(lang === 'fr' ? [
                  ['Grande Scène (15h–17h)', 'Table Ronde IA + 2e temps fort sur scène'],
                  ['Hackathon IA (17h)', 'Mentoring tech / pitch + 1 à 2 sièges au Jury'],
                  ['Espace B2B', 'Point de RDV dédié si souhaité'],
                  ["Média & Temps d'échange", 'Captation vidéo / clip + places 1er rang'],
                ] : [
                  ['Main Stage (3–5pm)', 'AI Round Table + 2nd highlight on stage'],
                  ['AI Hackathon (5pm)', 'Tech mentoring / pitch + 1 to 2 Jury seats'],
                  ['B2B Space', 'Dedicated meeting point if needed'],
                  ['Media & Networking', 'Video capture / clip + front-row seats'],
                ]).map(([label, detail]) => (
                  <div key={label} className="flex gap-2.5">
                    <Check className="w-3 h-3 shrink-0 mt-0.5" style={{ color: 'var(--ted-red)' }} />
                    <div>
                      <span className="font-label text-[0.6rem] uppercase tracking-[0.08em]" style={{ color: 'var(--grey-400)' }}>{label}</span>
                      <span style={{ color: 'var(--grey-500)', fontSize: '0.75rem' }}> : {detail}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <p className="text-xs italic" style={{ color: 'var(--grey-700)' }}>
            {t('TVA non applicable (art. 293 B du CGI). Facturation Asso 1901, comme une inscription à un salon ou une conférence.', 'VAT not applicable (art. 293 B CGI). Asso 1901 invoicing, like a conference or trade fair registration.')}
          </p>
        </div>
      </section>

      {/* ── LIEU ──────────────────────────────────────────── */}
      <section className="max-w-6xl mx-auto px-6 md:px-12 py-20 md:py-24">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
          <div>
            <p className="font-label text-[0.65rem] tracking-[0.2em] uppercase mb-4" style={{ color: 'var(--amber)' }}>
              {t('Le lieu', 'The venue')}
            </p>
            <h2 className="font-display font-light mb-6" style={{ fontSize: 'clamp(2rem, 5vw, 3rem)', lineHeight: 1, letterSpacing: '-0.025em', color: 'var(--off-white)' }}>
              Théâtre de Paris
            </h2>
            <p className="mb-6" style={{ color: 'var(--grey-400)', lineHeight: 1.7 }}>
              {t(
                'Un écrin historique au cœur de Paris 9e, privatisé de 9h30 à 22h pour vos échanges et prises de parole.',
                'A historic venue in the heart of Paris 9th, private from 9:30am to 10pm for your exchanges and presentations.'
              )}
            </p>
            <div className="flex flex-col gap-3">
              {(lang === 'fr' ? [
                ['1 100 places', 'Grande Salle'],
                ["Grand Foyer & Mezzanine", "Networking B2B en journée + Temps d'échange (20h30–22h)"],
                ['Loges partenaires', 'Backstage privatifs dédiés aux speakers et VP'],
                ['Régie son, lumière & captation vidéo', 'Pris en charge'],
              ] : [
                ['1,100 seats', 'Grand Theatre'],
                ['Grand Foyer & Mezzanine', 'B2B Networking all day + Networking time (8:30–10pm)'],
                ['Partner boxes', 'Private backstage spaces for speakers and VPs'],
                ['Sound, lighting & video capture', 'All included'],
              ]).map(([label, detail]) => (
                <div key={label} className="flex gap-3 items-start">
                  <div className="w-1 h-1 rounded-full mt-2 shrink-0" style={{ background: 'var(--ted-red)' }} />
                  <div>
                    <span style={{ color: 'var(--grey-300)', fontSize: '0.875rem' }}>{label}</span>
                    <span style={{ color: 'var(--grey-600)', fontSize: '0.8rem' }}> · {detail}</span>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-6 flex items-center gap-2">
              <MapPin className="w-3.5 h-3.5" style={{ color: 'var(--grey-600)' }} />
              <span style={{ color: 'var(--grey-600)', fontSize: '0.85rem' }}>15 rue Blanche, Paris 9e · {t('Métro Trinité / Saint-Lazare', 'Metro Trinité / Saint-Lazare')}</span>
            </div>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden" style={{ background: '#111' }}>
            <img
              src="https://i.imgur.com/jWYW67W.jpeg"
              alt="Théâtre de Paris"
              className="w-full h-full object-cover"
              loading="lazy"
              style={{ filter: 'grayscale(20%)' }}
            />
            <div className="absolute inset-0" style={{ background: 'linear-gradient(to top, rgba(0,0,0,0.6) 0%, transparent 50%)' }} />
            <div className="absolute bottom-4 left-4 right-4 p-3" style={{ background: 'rgba(0,0,0,0.7)', backdropFilter: 'blur(8px)' }}>
              <p className="font-label text-[0.6rem] tracking-[0.2em] uppercase" style={{ color: 'var(--ted-red)' }}>1 100 {t('PLACES · GRANDE SALLE', 'SEATS · GRAND THEATRE')}</p>
            </div>
          </div>
        </div>
      </section>

      {/* ── CONTACT ───────────────────────────────────────── */}
      <section style={{ background: 'var(--grey-900)', borderTop: '1px solid rgba(255,255,255,0.05)' }}>
        <div className="max-w-6xl mx-auto px-6 md:px-12 py-20 md:py-28">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
            <div>
              <p className="font-label text-[0.65rem] tracking-[0.2em] uppercase mb-4" style={{ color: 'var(--ted-red)' }}>
                {t('Prochaine étape', 'Next step')}
              </p>
              <h2 className="font-display font-light mb-6" style={{ fontSize: 'clamp(2rem, 5vw, 3.2rem)', lineHeight: 1.05, letterSpacing: '-0.025em', color: 'var(--off-white)' }}>
                {t('Construisons ensemble votre présence sur scène', 'Let\'s build your stage presence together')}
              </h2>
              <p style={{ color: 'var(--grey-400)', lineHeight: 1.7, marginBottom: '1.5rem' }}>
                {t(
                  'Un échange de 15 minutes pour identifier votre intervenant Table Ronde IA et bloquer votre format.',
                  'A 15-minute call to identify your AI Round Table speaker and lock in your format.'
                )}
              </p>
              <div className="p-4" style={{ borderLeft: '2px solid var(--ted-red)', background: 'rgba(235,0,40,0.05)' }}>
                <p className="text-sm" style={{ color: 'var(--grey-300)' }}>
                  {t('Places limitées · Options attribuées sur validation · Facturation Asso 1901', 'Limited places · Options subject to validation · Asso 1901 invoicing')}
                </p>
              </div>
            </div>

            <div className="flex flex-col gap-4">
              <div className="p-6" style={{ border: '1px solid rgba(255,255,255,0.08)', background: 'rgba(255,255,255,0.02)' }}>
                <span className="font-label text-[0.55rem] tracking-[0.2em] uppercase block mb-2" style={{ color: 'var(--grey-700)' }}>{t('Contact', 'Contact')}</span>
                <p className="text-xs mb-3" style={{ color: 'var(--grey-600)' }}>{t('Équipe TEDxIMT Paris', 'TEDxIMT Paris team')}</p>
                <a href="mailto:contact@tedximtparis.com" className="text-sm block mb-1 transition-opacity hover:opacity-70" style={{ color: 'var(--ted-red)' }}>contact@tedximtparis.com</a>
              </div>

              <a
                href="mailto:contact@tedximtparis.com?subject=Partenariat TEDxIMT Paris 2027 — Journée IA %26 Innovation"
                className="inline-flex items-center justify-center gap-2 py-4 font-label text-sm tracking-wide uppercase transition-all"
                style={{ background: 'var(--ted-red)', color: '#fff', letterSpacing: '0.08em' }}
              >
                <Mail className="w-4 h-4" />
                {t('Prendre contact', 'Get in touch')}
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ── BANDEROLE ORGANISATEURS ───────────────────────── */}
      <div style={{ background: '#0a0a0a', borderTop: '1px solid rgba(255,255,255,0.06)', borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
        <div className="max-w-6xl mx-auto px-6 md:px-12 py-5 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <Image
              src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSq4jUMcAyO5Ttl_f0mlqs-0UuLgrEQ4PPjOA&s"
              alt="Union des Élèves de l'IMT"
              width={36}
              height={36}
              className="rounded-sm object-contain"
              unoptimized
            />
            <div>
              <p className="font-label text-[0.6rem] tracking-[0.18em] uppercase" style={{ color: 'var(--grey-400)' }}>
                {t('Organisé par les étudiants du groupe Mines-Télécom', 'Organised by students of the Mines-Télécom group')}
              </p>
              <p className="font-label text-[0.55rem] tracking-[0.12em] uppercase mt-0.5" style={{ color: 'var(--grey-700)' }}>
                {t('Union des Élèves de l\'IMT · Association étudiante indépendante · Loi 1901', 'Union des Élèves de l\'IMT · Independent student association · Asso 1901')}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full" style={{ background: 'var(--ted-red)' }} />
            <span className="font-label text-[0.55rem] tracking-[0.18em] uppercase" style={{ color: 'var(--grey-600)' }}>
              TEDxIMT Paris · {t('Licence officielle TED', 'Official TED Licence')}
            </span>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
