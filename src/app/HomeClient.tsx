'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import Image from 'next/image';
import Navigation from '@/components/Navigation';
import { ArrowRight, Mail } from 'lucide-react';
import type { Speaker } from '@/types/database';

function useCountdown(targetDate: string) {
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });
  useEffect(() => {
    const target = new Date(targetDate).getTime();
    const update = () => {
      const diff = target - Date.now();
      if (diff > 0) {
        setTimeLeft({
          days: Math.floor(diff / 86400000),
          hours: Math.floor((diff % 86400000) / 3600000),
          minutes: Math.floor((diff % 3600000) / 60000),
          seconds: Math.floor((diff % 60000) / 1000),
        });
      }
    };
    update();
    const id = setInterval(update, 1000);
    return () => clearInterval(id);
  }, [targetDate]);
  return timeLeft;
}

type Props = {
  settings: Record<string, string>;
  speakers: Speaker[];
};

export default function HomeClient({ settings, speakers }: Props) {
  const countdown = useCountdown(settings['event_date_iso'] ?? '2027-02-22T09:00:00+01:00');
  const [email, setEmail] = useState('');
  const [newsletterStatus, setNewsletterStatus] = useState<'idle' | 'loading' | 'done' | 'error'>('idle');

  const eventDateDisplay = settings['event_date_display'] ?? '22 février 2027';
  const venue = settings['event_venue'] ?? 'Théâtre de Paris';

  const handleNewsletter = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setNewsletterStatus('loading');
    try {
      const { subscribeNewsletter } = await import('@/app/actions/newsletter');
      const res = await subscribeNewsletter(email);
      setNewsletterStatus(res.success ? 'done' : 'error');
    } catch {
      setNewsletterStatus('error');
    }
  };

  return (
    <div className="min-h-screen" style={{ background: '#000000', color: '#ffffff' }}>
      <Navigation />

      {/* ── 1. HERO ── */}
      <section className="relative overflow-hidden" style={{ minHeight: '80dvh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
        {/* Background photos */}
        <div className="absolute inset-0 pointer-events-none" aria-hidden>
          <div
            className="absolute inset-y-0 left-0 w-1/2 bg-cover bg-center"
            style={{ backgroundImage: 'url(https://i.imgur.com/m8Y6ao9.png)' }}
          />
          <div
            className="absolute inset-y-0 right-0 w-1/2 bg-cover bg-center"
            style={{ backgroundImage: 'url(https://i.imgur.com/jWYW67W.jpeg)' }}
          />
          {/* Overlay noir 30% — comme Montmartre */}
          <div className="absolute inset-0" style={{ background: 'rgba(0,0,0,0.50)' }} />
          <div
            className="absolute bottom-0 left-0 right-0"
            style={{ height: '50%', background: 'linear-gradient(to top, #000000 0%, transparent 100%)' }}
          />
        </div>

        {/* Contenu hero centré */}
        <div className="relative z-10 text-center px-4" style={{ maxWidth: '720px', paddingTop: '5rem', paddingBottom: '5rem' }}>
          {/* Titre thème */}
          <h1
            className="font-display font-normal mb-6"
            style={{
              fontSize: 'clamp(4rem, 12vw, 9rem)',
              lineHeight: 0.88,
              letterSpacing: '-0.03em',
              animation: 'heroFadeUp 1s cubic-bezier(0.22,1,0.36,1) 0.15s both',
            }}
          >
            <span style={{ display: 'block', color: '#ffffff' }}>What</span>
            <em style={{ display: 'block', color: '#eb0028', fontStyle: 'italic' }}>Connects</em>
            <span style={{ display: 'block', color: '#ffffff' }}>Us</span>
          </h1>

          {/* Tagline */}
          <p
            className="mb-10"
            style={{
              fontSize: 'clamp(1rem, 2.5vw, 1.25rem)',
              color: 'rgba(255,255,255,0.85)',
              letterSpacing: '0.02em',
              animation: 'heroFadeUp 1s cubic-bezier(0.22,1,0.36,1) 0.3s both',
            }}
          >
            {eventDateDisplay} · {venue}
          </p>

          {/* CTAs */}
          <div
            className="flex flex-col sm:flex-row gap-4 justify-center"
            style={{ animation: 'heroFadeUp 1s cubic-bezier(0.22,1,0.36,1) 0.45s both' }}
          >
            <Link href="/register" className="btn-primary">
              Réserver ma place <ArrowRight className="w-4 h-4" />
            </Link>
            <Link href="/programme" className="btn-outline">
              Voir le programme
            </Link>
          </div>

          {/* Countdown */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.7 }}
            className="flex flex-wrap gap-8 justify-center mt-14"
          >
            {[
              { value: countdown.days, label: 'jours' },
              { value: countdown.hours, label: 'heures' },
              { value: countdown.minutes, label: 'min' },
              { value: countdown.seconds, label: 'sec' },
            ].map(({ value, label }, i) => (
              <div key={label} className="flex flex-col items-center">
                <span
                  className="tabular-nums font-bold"
                  style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', color: '#ffffff', lineHeight: 1 }}
                >
                  {String(value).padStart(2, '0')}
                </span>
                <span style={{ fontSize: '0.6875rem', color: 'rgba(255,255,255,0.45)', letterSpacing: '0.15em', textTransform: 'uppercase', marginTop: '4px' }}>
                  {label}
                </span>
                {i < 3 && <span style={{ display: 'none' }}>·</span>}
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── 2. INTRO / THÈME — tout noir ── */}
      <section style={{ background: '#000000', padding: '5rem 1rem' }}>
        <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
          <p style={{ fontSize: '0.6875rem', fontWeight: 600, letterSpacing: '0.2em', textTransform: 'uppercase', color: '#eb0028', marginBottom: '2rem' }}>
            Le thème · 2027
          </p>
          <div className="grid md:grid-cols-2" style={{ gap: 'clamp(2rem, 5vw, 5rem)', alignItems: 'start' }}>
            <h2
              className="font-display font-light"
              style={{ fontSize: 'clamp(2.5rem, 6vw, 5rem)', lineHeight: 0.95, letterSpacing: '-0.025em', color: '#ffffff' }}
            >
              Ce qui<br />
              <em style={{ color: '#eb0028', fontStyle: 'italic' }}>nous</em>
              <br />relie
            </h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
              <p style={{ fontSize: '1.125rem', lineHeight: 1.65, color: 'rgba(255,255,255,0.7)' }}>
                À une époque de connectivité sans précédent, nous sommes paradoxalement plus isolés que jamais. Quels sont les fils invisibles qui nous unissent — à travers les cultures, les disciplines et les générations ?
              </p>
              <p style={{ fontSize: '1.125rem', lineHeight: 1.65, color: 'rgba(255,255,255,0.7)' }}>
                TEDx IMT Paris 2027 réunit penseurs, ingénieurs, artistes et entrepreneurs pour explorer les forces qui connectent — et parfois divisent — notre monde.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── 3. SPEAKERS ── */}
      <section style={{ background: '#000000', padding: '5rem 1rem' }}>
        <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
          <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', marginBottom: '3rem' }}>
            <div>
              <p style={{ fontSize: '0.6875rem', fontWeight: 600, letterSpacing: '0.2em', textTransform: 'uppercase', color: '#eb0028', marginBottom: '0.75rem' }}>
                Intervenants
              </p>
              <h2 style={{ fontSize: 'clamp(1.875rem, 4vw, 2.5rem)', fontWeight: 700, color: '#ffffff', lineHeight: 1.1 }}>
                Conférenciers
              </h2>
            </div>
            <Link
              href="/speakers"
              style={{ fontSize: '0.8125rem', fontWeight: 700, color: 'rgba(255,255,255,0.55)', letterSpacing: '0.05em', textTransform: 'uppercase', textDecoration: 'none' }}
            >
              Tous →
            </Link>
          </div>

          {speakers.length > 0 ? (
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '2.5rem 1.5rem', justifyContent: 'center' }}>
              {speakers.slice(0, 4).map((speaker) => (
                <div key={speaker.id} style={{ maxWidth: '280px', flex: '1 1 200px', textAlign: 'center' }}>
                  <div style={{ aspectRatio: '3/4', position: 'relative', overflow: 'hidden', marginBottom: '1rem', filter: 'grayscale(100%)', background: '#191919' }}>
                    {speaker.image_url && (
                      <Image src={speaker.image_url} alt={speaker.name} fill className="object-cover object-top" />
                    )}
                  </div>
                  <p style={{ fontSize: '1.125rem', fontWeight: 700, color: '#ffffff', marginBottom: '0.25rem' }}>{speaker.name}</p>
                  <p style={{ fontSize: '0.875rem', color: '#b4b4b4', fontStyle: 'italic' }}>{speaker.title}</p>
                  {speaker.theme && (
                    <p style={{ fontSize: '0.6875rem', fontWeight: 600, letterSpacing: '0.15em', textTransform: 'uppercase', color: '#eb0028', marginTop: '0.5rem' }}>{speaker.theme}</p>
                  )}
                </div>
              ))}
            </div>
          ) : (
            /* Annonce intervenants */
            <div style={{ borderTop: '1px solid rgba(255,255,255,0.08)', paddingTop: '3rem' }}>
              <div className="grid md:grid-cols-[1fr_2fr]" style={{ gap: 'clamp(2rem, 5vw, 4rem)', alignItems: 'start' }}>
                <div>
                  <div style={{ width: '2rem', height: '2px', background: '#eb0028', marginBottom: '1.5rem' }} />
                  <h3
                    className="font-display font-light"
                    style={{ fontSize: 'clamp(1.75rem, 3vw, 2.5rem)', lineHeight: 1.1, letterSpacing: '-0.02em', color: '#ffffff' }}
                  >
                    Annonces à<br />l&apos;automne 2026
                  </h3>
                </div>
                <div>
                  <p style={{ fontSize: '1rem', lineHeight: 1.65, color: 'rgba(255,255,255,0.6)', marginBottom: '1.5rem' }}>
                    Les conférenciers de TEDx IMT Paris 2027 seront révélés progressivement à partir de l&apos;automne 2026. Cinq axes thématiques guident notre sélection.
                  </p>
                  <p style={{ fontSize: '0.75rem', letterSpacing: '0.12em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.3)', lineHeight: 2 }}>
                    Social · Technologie · Environnement · Sciences · Culture
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* ── 4. EXPERIENCE — liste bordure rouge gauche, style Montmartre ── */}
      <section style={{ background: '#000000', padding: '5rem 1rem', borderTop: '1px solid rgba(255,255,255,0.06)' }}>
        <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
          <div className="grid md:grid-cols-[1fr_1.6fr]" style={{ gap: 'clamp(3rem, 6vw, 6rem)', alignItems: 'start' }}>

            {/* Gauche */}
            <div>
              <p style={{ fontSize: '0.6875rem', fontWeight: 600, letterSpacing: '0.2em', textTransform: 'uppercase', color: '#eb0028', marginBottom: '1.25rem' }}>
                L&apos;expérience
              </p>
              <h2
                className="font-display font-light"
                style={{ fontSize: 'clamp(2.5rem, 5vw, 4rem)', lineHeight: 0.95, letterSpacing: '-0.025em', color: '#ffffff', marginBottom: '1.5rem' }}
              >
                Une journée<br />à part entière
              </h2>
              <p style={{ fontSize: '1rem', lineHeight: 1.65, color: 'rgba(255,255,255,0.55)', marginBottom: '2rem' }}>
                Le 22 février 2027, le Théâtre de Paris accueille une journée de conférences, de rencontres et d&apos;échanges inattendus.
              </p>
              <Link href="/register" className="btn-primary">
                Réserver ma place <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            {/* Droite — liste style Montmartre : bordure rouge gauche */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem', borderLeft: '2px solid #eb0028', paddingLeft: '1.5rem' }}>
              {[
                {
                  title: 'Des conférences qui inspirent',
                  body: "Des intervenants d'exception partagent des idées qui méritent d'être entendues — en direct, sur scène, à Paris.",
                },
                {
                  title: 'Un réseau choisi',
                  body: "Des moments structurés pour rencontrer chercheurs, ingénieurs, artistes et entrepreneurs venus de toute l'Europe.",
                },
                {
                  title: "Un lieu d'exception",
                  body: "Le Théâtre de Paris — une scène historique au cœur du 9e arrondissement, à la hauteur des idées qui s'y expriment.",
                },
              ].map((item) => (
                <div key={item.title}>
                  <h3 style={{ fontSize: '1.25rem', fontWeight: 700, color: '#ffffff', marginBottom: '0.35rem', lineHeight: 1.2 }}>
                    {item.title}
                  </h3>
                  <p style={{ fontSize: '1rem', lineHeight: 1.6, color: 'rgba(255,255,255,0.55)' }}>{item.body}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── 5. PARTNERS — logos blancs sur noir (pas de cartes) ── */}
      <section style={{ background: '#000000', padding: '5rem 1rem', borderTop: '1px solid rgba(255,255,255,0.06)' }}>
        <div style={{ maxWidth: '1100px', margin: '0 auto', textAlign: 'center' }}>
          <h2 style={{ fontSize: 'clamp(1.5rem, 3vw, 2rem)', fontWeight: 700, color: '#ffffff', marginBottom: '0.75rem' }}>
            Partenaires institutionnels
          </h2>
          <p style={{ fontSize: '1rem', color: 'rgba(255,255,255,0.45)', marginBottom: '3rem' }}>
            TEDx IMT Paris est porté par l&apos;Institut Mines-Télécom et le réseau européen EULiST.
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '3rem', justifyContent: 'center', alignItems: 'center', marginBottom: '2.5rem' }}>
            {[
              { src: 'https://upload.wikimedia.org/wikipedia/commons/b/b0/IMT_logo_2017.png', alt: 'IMT', w: 80 },
              { src: 'https://eulist.university/wp-content/themes/eulist/images/logo-new.png', alt: 'EULiST', w: 100 },
              { src: 'https://www.imt-atlantique.fr/sites/default/files/ecole/logos/imtatlantique/imtatlantique-rvb-reserve.png', alt: 'IMT Atlantique', w: 130 },
            ].map((logo) => (
              <div
                key={logo.alt}
                style={{ opacity: 0.45, transition: 'opacity 0.2s', filter: 'brightness(0) invert(1)' }}
                onMouseEnter={e => (e.currentTarget.style.opacity = '0.8')}
                onMouseLeave={e => (e.currentTarget.style.opacity = '0.45')}
              >
                <Image src={logo.src} alt={logo.alt} width={logo.w} height={40} className="object-contain h-8 md:h-10 w-auto" unoptimized />
              </div>
            ))}
          </div>
          <Link href="/partners" style={{ fontSize: '0.8125rem', fontWeight: 700, color: 'rgba(255,255,255,0.35)', letterSpacing: '0.08em', textTransform: 'uppercase' }}>
            Devenir partenaire →
          </Link>
        </div>
      </section>

      {/* ── 6. NEWSLETTER — section noire flat, form inline ── */}
      <section style={{ background: '#000000', padding: '5rem 1rem', borderTop: '1px solid rgba(255,255,255,0.06)' }}>
        <div style={{ maxWidth: '680px', margin: '0 auto', textAlign: 'center' }}>
          <p style={{ fontSize: '0.6875rem', fontWeight: 600, letterSpacing: '0.2em', textTransform: 'uppercase', color: '#eb0028', marginBottom: '1.5rem' }}>
            Restez informés
          </p>
          <h2
            className="font-display font-light"
            style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)', lineHeight: 1, letterSpacing: '-0.02em', color: '#ffffff', marginBottom: '1rem' }}
          >
            Ne rien manquer
          </h2>
          <p style={{ fontSize: '1rem', color: 'rgba(255,255,255,0.5)', marginBottom: '2.5rem', lineHeight: 1.6 }}>
            Annonces de conférenciers, programme, ouverture des inscriptions.<br />Soyez les premiers informés.
          </p>

          {newsletterStatus === 'done' ? (
            <p style={{ fontSize: '0.875rem', letterSpacing: '0.1em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.7)' }}>
              ✓ Vous êtes sur la liste
            </p>
          ) : (
            <form
              onSubmit={handleNewsletter}
              style={{
                background: '#ffffff',
                borderRadius: '6px',
                display: 'flex',
                padding: '4px',
                maxWidth: '520px',
                margin: '0 auto',
              }}
            >
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="votre@email.com"
                required
                style={{
                  flex: 1,
                  border: 'none',
                  outline: 'none',
                  padding: '0.875rem 1rem',
                  fontSize: '1rem',
                  color: '#191919',
                  background: 'transparent',
                  borderRadius: '4px',
                }}
              />
              <button
                type="submit"
                disabled={newsletterStatus === 'loading'}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.4rem',
                  padding: '0.875rem 1.5rem',
                  background: '#eb0028',
                  color: '#ffffff',
                  border: 'none',
                  borderRadius: '4px',
                  fontSize: '0.8125rem',
                  fontWeight: 700,
                  letterSpacing: '0.05em',
                  textTransform: 'uppercase',
                  cursor: 'pointer',
                  whiteSpace: 'nowrap',
                  transition: 'transform 0.15s ease',
                }}
              >
                <Mail className="w-3.5 h-3.5" />
                {newsletterStatus === 'loading' ? 'Envoi…' : "S'inscrire"}
              </button>
            </form>
          )}
          {newsletterStatus === 'error' && (
            <p style={{ marginTop: '0.75rem', fontSize: '0.875rem', color: '#ff6b6b' }}>Une erreur est survenue. Veuillez réessayer.</p>
          )}
        </div>
      </section>
    </div>
  );
}
