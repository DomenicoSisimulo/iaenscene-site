'use client';
import { useState } from 'react';
import { sendContactEmail } from './actions/contact';
import Image from 'next/image';
import Link from 'next/link';
import SchoolTicker from './SchoolTicker';

export default function Home() {
  const [form, setForm] = useState({ nom: '', entreprise: '', nombre: '', offre: '', message: '' });
  const [sent, setSent] = useState(false);

  const [submitError, setSubmitError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setSubmitError('');
    const result = await sendContactEmail(form);
    setSubmitting(false);
    if (result.success) {
      setSent(true);
    } else {
      setSubmitError(result.error ?? 'Une erreur est survenue.');
    }
  };
  const goContact = (offre?: string) => {
    if (offre) setForm(f => ({ ...f, offre }));
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      {/* NAV */}
      <nav style={{ position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100, background: 'rgba(246,241,233,0.97)', backdropFilter: 'blur(8px)', borderBottom: '1px solid rgba(20,17,16,0.1)', padding: '0.875rem 0' }}>
        <div className="wrap" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '1rem' }}>
          <span style={{ fontWeight: 700, fontSize: 'clamp(0.8125rem, 2vw, 0.9375rem)', letterSpacing: '-0.01em', fontFamily: "'Playfair Display', Georgia, serif", flexShrink: 0 }}>
            Journée de l&rsquo;IA et de l&rsquo;innovation
          </span>
          <button className="btn btn-fill" onClick={() => goContact()} style={{ padding: '0.5rem 1.125rem', fontSize: '0.8125rem', flexShrink: 0 }}>
            Recevoir l&rsquo;offre
          </button>
        </div>
      </nav>

      {/* HERO */}
      <section style={{ position: 'relative', minHeight: '100dvh', display: 'flex', flexDirection: 'column', justifyContent: 'flex-end', paddingTop: '5rem', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', inset: 0 }}>
          <Image src="/salle.jpg" alt="Grande Salle du Théâtre de Paris, fauteuils rouges et balcons dorés" fill sizes="100vw" style={{ objectFit: 'cover', objectPosition: 'center' }} unoptimized priority />
          <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to bottom, rgba(20,17,16,0.4) 0%, rgba(20,17,16,0.3) 40%, rgba(20,17,16,0.88) 80%, #141110 100%)' }} />
        </div>
        <div className="wrap" style={{ position: 'relative', zIndex: 1, paddingBottom: 'clamp(3rem, 7vw, 5rem)' }}>
          <p style={{ fontSize: '0.75rem', fontWeight: 700, letterSpacing: '0.16em', textTransform: 'uppercase', color: 'var(--gold)', marginBottom: '1.5rem' }}>
            Lundi 1er mars 2027 &nbsp;&middot;&nbsp; Théâtre de Paris
          </p>
          <h1 style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: 'clamp(2.75rem, 9vw, 8rem)', fontWeight: 700, letterSpacing: '-0.03em', lineHeight: 0.9, color: '#F6F1E9', marginBottom: '2rem' }}>
            Journée<br />
            <span style={{ color: 'var(--gold)' }}>de l&rsquo;IA</span><br />
            &amp; Innovation
          </h1>
          <p style={{ fontSize: 'clamp(0.9375rem, 1.5vw, 1.125rem)', color: 'rgba(246,241,233,0.72)', maxWidth: '44ch', lineHeight: 1.65, marginBottom: '2.5rem' }}>
            Un hackathon, des rencontres B2B et une table ronde sur la grande scène du Théâtre de Paris. Une journée où entreprises et élèves ingénieurs se rencontrent autour de l&rsquo;IA.
          </p>
          <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
            <a href="#offres" style={{ background: '#F6F1E9', border: '2px solid #F6F1E9', color: '#141110', padding: '0.875rem 2rem', fontSize: '0.9rem', fontWeight: 700, cursor: 'pointer', textDecoration: 'none', display: 'inline-flex', alignItems: 'center', letterSpacing: '0.03em' }}>
              Voir les offres
            </a>
            <button onClick={() => goContact()} style={{ background: 'transparent', border: '2px solid rgba(246,241,233,0.35)', color: '#F6F1E9', padding: '0.75rem 1.5rem', fontSize: '0.9rem', fontWeight: 600, cursor: 'pointer' }}>
              Recevoir l&rsquo;offre
            </button>
          </div>
        </div>
      </section>

      {/* TICKER */}
      <SchoolTicker />

      {/* TROIS ACTES */}
      <section style={{ background: 'var(--bg)', padding: 'clamp(3.5rem, 7vw, 7rem) 0' }}>
        <div className="wrap" style={{ marginBottom: '3rem' }}>
          <p className="label" style={{ marginBottom: '1rem' }}>La journée</p>
          <h2 style={{ fontSize: 'clamp(1.75rem, 4vw, 3rem)', letterSpacing: '-0.02em' }}>Une journée en trois actes</h2>
        </div>
        <div className="g3 wrap" style={{ gap: 0 }}>
          {[
            {
              img: '/hackathon.jpg',
              alt: "Des équipes d'élèves ingénieurs au travail lors d'un hackathon IA",
              label: 'Acte I · Le matin',
              title: 'Le hackathon',
              text: "Des équipes d'élèves ingénieurs construisent un prototype en trois heures et demie. Vos experts les coachent et siègent au jury.",
            },
            {
              img: '/foyer.jpg',
              alt: 'Le Grand Foyer du Théâtre de Paris éclairé, espace de networking B2B',
              label: 'Toute la journée',
              title: 'Les Coulisses',
              text: "Le Grand Foyer et la Mezzanine accueillent les rencontres B2B : rendez-vous ciblés entre décideurs, experts et élèves.",
            },
            {
              img: '/scene-table-ronde.jpg',
              alt: 'La scène du Théâtre de Paris lors d\'un débat avec des intervenants',
              label: "Acte II · L'après-midi",
              title: 'La table ronde',
              text: "Un débat sur l'IA en entreprise sur la grande scène, avec Didier Gaultier (Orange) et d'autres intervenants annoncés en janvier.",
            },
          ].map(({ img, alt, label, title, text }) => (
            <div key={title} className="card-hover" style={{ borderTop: '2px solid var(--gold)' }}>
              <div style={{ position: 'relative', aspectRatio: '4/3', overflow: 'hidden' }}>
                <Image src={img} alt={alt} fill sizes="(max-width:640px) 100vw, 33vw" style={{ objectFit: 'cover', objectPosition: 'center' }} unoptimized loading="lazy" />
              </div>
              <div style={{ padding: '1.75rem 1.5rem 2.5rem', background: 'var(--bg)' }}>
                <p className="label" style={{ marginBottom: '0.75rem' }}>{label}</p>
                <h3 style={{ fontSize: '1.25rem', marginBottom: '0.75rem' }}>{title}</h3>
                <p style={{ fontSize: '0.9rem', color: 'var(--ink-muted)', lineHeight: 1.65 }}>{text}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* LIEN HACKATHON */}
      <div style={{ background: 'var(--bg-dark)', padding: '1.25rem 0' }}>
        <div className="wrap" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem' }}>
          <p style={{ fontSize: '0.875rem', color: 'rgba(246,241,233,0.65)' }}>
            Élève ingénieur ? Le hackathon est ouvert à ton école.
          </p>
          <a href="/hackathon" target="_blank" rel="noopener noreferrer" style={{ fontSize: '0.8125rem', fontWeight: 700, color: '#B8924A', letterSpacing: '0.03em', textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: '0.4rem', whiteSpace: 'nowrap' }}>
            Page hackathon étudiants &nbsp;→
          </a>
        </div>
      </div>

      {/* PROGRAMME */}
      <section style={{ background: '#fff', padding: 'clamp(2.5rem, 5vw, 4rem) 0' }}>
        <div className="wrap">
          <p className="label" style={{ marginBottom: '2rem' }}>Programme</p>
          <div style={{ overflowX: 'auto', WebkitOverflowScrolling: 'touch' }}>
            <table style={{ borderCollapse: 'collapse', minWidth: '400px', maxWidth: '640px' }}>
              <tbody>
                {[
                  ['9h30', 'Lever de rideau : accueil et ouverture du hackathon'],
                  ['9h30 à 13h00', 'Acte I : hackathon, avec les Coulisses B2B en parallèle', true],
                  ['13h00 à 14h00', 'Entracte : déjeuner'],
                  ['14h00 à 15h00', 'Coaching des finalistes'],
                  ['15h00 à 17h00', 'Acte II : table ronde sur la grande scène', true],
                  ['17h00 à 18h30', 'Rappel : finale du hackathon et remise des prix', true],
                ].map(([t, l, h], i) => (
                  <tr key={i} style={{ borderTop: '1px solid var(--border)' }}>
                    <td style={{ padding: '0.9rem 1.5rem 0.9rem 0', fontSize: '0.8rem', color: h ? 'var(--accent)' : 'var(--ink-faint)', fontWeight: 600, whiteSpace: 'nowrap', verticalAlign: 'top' }}>{t as string}</td>
                    <td style={{ padding: '0.9rem 0', fontSize: '0.9375rem', color: h ? 'var(--ink)' : 'var(--ink-muted)', fontWeight: h ? 600 : 400 }}>{l as string}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p style={{ marginTop: '1.5rem', fontSize: '0.8125rem', color: 'var(--ink-faint)', borderLeft: '2px solid var(--gold)', paddingLeft: '1rem' }}>
            Le soir, au même endroit : TEDxIMT Paris, événement indépendant, billetterie séparée.{' '}
            <a href="https://tedximtparis.com" style={{ color: 'var(--accent)' }}>tedximtparis.com</a>
          </p>
        </div>
      </section>

      {/* TABLE RONDE */}
      <section style={{ background: '#fff', padding: 'clamp(3.5rem, 7vw, 6rem) 0' }}>
        <div className="wrap">
          <div className="g2">
            <div style={{ position: 'relative', aspectRatio: '3/4', overflow: 'hidden' }}>
              <Image src="/scene-table-ronde.jpg" alt="La scène du Théâtre de Paris lors d'un débat avec des intervenants" fill sizes="(max-width:900px) 100vw, 50vw" style={{ objectFit: 'cover', objectPosition: 'top' }} unoptimized loading="lazy" />
            </div>
            <div>
              <p className="label" style={{ marginBottom: '1rem' }}>Acte II &middot; 15h à 17h</p>
              <h2 style={{ fontSize: 'clamp(1.4rem, 3vw, 2rem)', marginBottom: '1rem', letterSpacing: '-0.02em' }}>
                L&rsquo;IA en entreprise : entre ambition et terrain
              </h2>
              <p style={{ color: 'var(--ink-muted)', fontSize: '0.9375rem', marginBottom: '2rem', lineHeight: 1.65 }}>
                Deux heures de débat sur la grande scène, devant la salle. Intervenants annoncés en janvier.
              </p>
              <div style={{ padding: '1.25rem', background: 'var(--accent-light)', borderLeft: '3px solid var(--accent)', marginBottom: '1.5rem', display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
                <div style={{ width: '48px', height: '48px', borderRadius: '50%', flexShrink: 0, overflow: 'hidden', position: 'relative' }}>
                  <Image src="/didier-gaultier.jpg" alt="Portrait de Didier Gaultier" fill style={{ objectFit: 'cover' }} unoptimized />
                </div>
                <div>
                  <p style={{ fontSize: '0.6875rem', fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--accent)', marginBottom: '0.3rem' }}>Confirmé</p>
                  <p style={{ fontWeight: 700, fontSize: '1rem', marginBottom: '0.15rem', fontFamily: "'Playfair Display', Georgia, serif" }}>Didier Gaultier</p>
                  <p style={{ color: 'var(--ink-muted)', fontSize: '0.875rem' }}>Head of Innovation & AI, Orange</p>
                </div>
              </div>
              <button onClick={() => goContact("Venir et s'impliquer")} className="btn btn-gold" style={{ fontSize: '0.875rem' }}>
                Demander un siège sur scène
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* OFFRES */}
      <section id="offres" style={{ background: '#fff', padding: 'clamp(4rem, 8vw, 7rem) 0' }}>
        <div className="wrap">
          <div style={{ marginBottom: '4rem' }}>
            <p className="label" style={{ marginBottom: '1rem' }}>Participer</p>
            <h2 style={{ fontSize: 'clamp(1.75rem, 4vw, 2.75rem)', marginBottom: '1.25rem', letterSpacing: '-0.025em' }}>
              Trois façons de venir
            </h2>
            <p style={{ color: 'var(--ink-muted)', fontSize: '0.9375rem', maxWidth: '42rem', lineHeight: 1.65 }}>
              Tarifs communiqués sous 48 h. Une participation réglée sur budget événement ou formation.
            </p>
          </div>

          <div className="offers-grid">
            {/* OFFRE 1 — MISE EN AVANT */}
            <div style={{ background: 'var(--bg-dark)', padding: '2.5rem 2rem', display: 'flex', flexDirection: 'column', position: 'relative', overflow: 'hidden' }}>
              <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '2px', background: 'var(--gold)' }} />
              <div style={{ marginBottom: '2rem' }}>
                <p style={{ fontSize: '0.625rem', fontWeight: 700, letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--gold)', marginBottom: '1rem' }}>
                  Le plus demandé
                </p>
                <h3 style={{ fontSize: '1.25rem', fontFamily: "'Playfair Display', Georgia, serif", color: '#F6F1E9', marginBottom: '0.5rem', lineHeight: 1.2 }}>
                  Venir à titre individuel
                </h3>
                <p style={{ fontSize: '0.8rem', color: 'rgba(246,241,233,0.35)' }}>Facture à votre nom</p>
              </div>
              <ul style={{ margin: '0 0 auto', padding: 0, listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.625rem' }}>
                {['Journée complète', 'Table ronde sur grande scène', 'Rencontres B2B', "Temps d'échange en fin de journée"].map(it => (
                  <li key={it} style={{ fontSize: '0.875rem', color: 'rgba(246,241,233,0.65)', display: 'flex', gap: '0.625rem', alignItems: 'flex-start' }}>
                    <span style={{ color: 'var(--gold)', flexShrink: 0, marginTop: '0.15rem', fontSize: '0.5rem' }}>◆</span>
                    {it}
                  </li>
                ))}
              </ul>
              <button onClick={() => goContact('Venir à titre individuel')} className="btn btn-gold" style={{ fontSize: '0.8125rem', marginTop: '2rem' }}>
                Recevoir l&rsquo;offre
              </button>
            </div>

            {/* OFFRE 2 */}
            <div style={{ background: 'var(--bg)', padding: '2.5rem 2rem', display: 'flex', flexDirection: 'column', borderTop: '2px solid var(--border-dark)' }}>
              <div style={{ marginBottom: '2rem' }}>
                <h3 style={{ fontSize: '1.25rem', fontFamily: "'Playfair Display', Georgia, serif", marginBottom: '0.5rem', lineHeight: 1.2 }}>
                  Venir avec son équipe
                </h3>
                <p style={{ fontSize: '0.8rem', color: 'var(--ink-faint)' }}>Facture au nom de votre entreprise</p>
              </div>
              <ul style={{ margin: '0 0 auto', padding: 0, listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.625rem' }}>
                {['Rotation libre selon vos agendas', 'Table ronde et Coulisses B2B', 'Rendez-vous ciblés avec les élèves', 'Tarif dégressif par personne'].map(it => (
                  <li key={it} style={{ fontSize: '0.875rem', color: 'var(--ink-muted)', display: 'flex', gap: '0.625rem', alignItems: 'flex-start' }}>
                    <span style={{ color: 'var(--ink-faint)', flexShrink: 0, marginTop: '0.15rem', fontSize: '0.5rem' }}>◆</span>
                    {it}
                  </li>
                ))}
              </ul>
              <button onClick={() => goContact('Venir avec son équipe')} className="btn btn-fill" style={{ fontSize: '0.8125rem', marginTop: '2rem' }}>
                Recevoir l&rsquo;offre
              </button>
            </div>

            {/* OFFRE 3 */}
            <div style={{ background: 'var(--bg)', padding: '2.5rem 2rem', display: 'flex', flexDirection: 'column', borderTop: '2px solid var(--border-dark)' }}>
              <div style={{ marginBottom: '2rem' }}>
                <h3 style={{ fontSize: '1.25rem', fontFamily: "'Playfair Display', Georgia, serif", marginBottom: '0.5rem', lineHeight: 1.2 }}>
                  Venir et s&rsquo;impliquer
                </h3>
                <p style={{ fontSize: '0.8rem', color: 'var(--ink-faint)' }}>Places limitées, sur validation</p>
              </div>
              <ul style={{ margin: '0 0 auto', padding: 0, listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.625rem' }}>
                {['Tout ce qui précède', 'Siège au jury du hackathon', 'Coaching des équipes', 'Prise de parole sur scène'].map(it => (
                  <li key={it} style={{ fontSize: '0.875rem', color: 'var(--ink-muted)', display: 'flex', gap: '0.625rem', alignItems: 'flex-start' }}>
                    <span style={{ color: 'var(--ink-faint)', flexShrink: 0, marginTop: '0.15rem', fontSize: '0.5rem' }}>◆</span>
                    {it}
                  </li>
                ))}
              </ul>
              <button onClick={() => goContact("Venir et s'impliquer")} className="btn btn-fill" style={{ fontSize: '0.8125rem', marginTop: '2rem' }}>
                Recevoir l&rsquo;offre
              </button>
            </div>
          </div>

          <p style={{ marginTop: '1.5rem', fontSize: '0.8rem', color: 'var(--ink-faint)', textAlign: 'center' }}>
            Association loi 1901 &nbsp;·&nbsp; TVA non applicable, article 293 B du CGI
          </p>
        </div>
      </section>

      {/* LIEU */}
      <section style={{ background: 'var(--bg)', padding: 'clamp(3rem, 6vw, 5rem) 0' }}>
        <div className="wrap">
          <p className="label" style={{ marginBottom: '2rem' }}>Le lieu</p>
          <div className="g2" style={{ gap: '2rem', marginBottom: '2.5rem' }}>
            {[
              { img: '/facade.jpg', alt: 'Façade du Théâtre de Paris, 15 rue Blanche' },
              { img: '/salle-variante.jpg', alt: 'Grande Salle du Théâtre de Paris vue de face, rideau rouge' },
              { img: '/foyer.jpg', alt: 'Grand Foyer éclairé du Théâtre de Paris' },
              { img: '/mezzanine.jpg', alt: 'Vue depuis la mezzanine du Théâtre de Paris' },
            ].map(({ img, alt }) => (
              <div key={img} style={{ position: 'relative', aspectRatio: '4/3', overflow: 'hidden' }}>
                <Image src={img} alt={alt} fill sizes="(max-width:900px) 100vw, 50vw" style={{ objectFit: 'cover' }} unoptimized loading="lazy" />
              </div>
            ))}
          </div>
          <div className="g2">
            <div>
              <h2 style={{ fontSize: 'clamp(1.5rem, 3vw, 2rem)', marginBottom: '1.5rem' }}>Théâtre de Paris</h2>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                {[
                  ['Adresse', '15 rue Blanche, 75009 Paris'],
                  ['Accès', 'Métro Trinité (12) ou Saint-Lazare (3, 12, 13)'],
                  ['Capacité', 'Grande Salle de 1 100 places'],
                  ['B2B', 'Grand Foyer & Mezzanine toute la journée'],
                  ['Horaires', '9h30 à 18h30'],
                  ['PMR', 'Accès aux personnes à mobilité réduite'],
                ].map(([k, v]) => (
                  <div key={k as string} style={{ display: 'flex', gap: '1.5rem', fontSize: '0.9rem', flexWrap: 'wrap' }}>
                    <span style={{ color: 'var(--gold)', minWidth: '5rem', fontWeight: 600 }}>{k as string}</span>
                    <span style={{ color: 'var(--ink-muted)' }}>{v as string}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PARTENAIRES */}
      <section style={{ background: '#fff', padding: 'clamp(2.5rem, 5vw, 4rem) 0' }}>
        <div className="wrap" style={{ display: 'flex', alignItems: 'center', gap: '3rem', flexWrap: 'wrap' }}>
          <p style={{ fontSize: '0.6875rem', fontWeight: 700, letterSpacing: '0.16em', textTransform: 'uppercase', color: 'var(--ink-faint)', flexShrink: 0 }}>Avec le soutien de</p>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="https://upload.wikimedia.org/wikipedia/commons/c/c8/Orange_logo.svg"
            alt="Orange"
            style={{ height: '52px', width: 'auto', display: 'block' }}
            onError={e => {
              const img = e.target as HTMLImageElement;
              img.style.display = 'none';
              const span = document.createElement('span');
              span.textContent = 'Orange';
              span.style.cssText = 'font-size:2rem;font-weight:800;color:#FF7900;font-family:Playfair Display,Georgia,serif;letter-spacing:-0.02em';
              img.parentNode?.appendChild(span);
            }}
          />
        </div>
      </section>

      {/* ORGANISATEURS */}
      <section style={{ background: 'var(--bg)', padding: 'clamp(2.5rem, 5vw, 3.5rem) 0' }}>
        <div className="wrap">
          <div className="g2" style={{ gap: '2.5rem' }}>
            <div style={{ position: 'relative', aspectRatio: '3/2', overflow: 'hidden' }}>
              <Image src="/hackathon.jpg" alt="L'équipe organisatrice de la Journée de l'IA et de l'innovation" fill sizes="(max-width:900px) 100vw, 50vw" style={{ objectFit: 'cover' }} unoptimized loading="lazy" />
            </div>
            <div>
              <p style={{ fontSize: '0.6875rem', fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--ink-faint)', marginBottom: '1rem' }}>Organisateurs</p>
              <p style={{ fontSize: '0.9375rem', color: 'var(--ink-muted)', marginBottom: '1.5rem', lineHeight: 1.65 }}>
                Organisée par l&rsquo;Union des élèves de l&rsquo;IMT, association étudiante indépendante (loi 1901), avec des élèves des écoles du réseau des Mines et des Télécoms.
              </p>
              <div style={{ display: 'flex', gap: '1.5rem', flexWrap: 'wrap' }}>
                {[
                  { nom: 'Théo Pereira De Araujo', role: 'Président' },
                  { nom: 'Charles Husson', role: 'Partenariats' },
                  { nom: 'Paul Gerbaud', role: 'Organisation' },
                ].map(({ nom, role }) => (
                  <div key={nom}>
                    <p style={{ fontWeight: 700, fontSize: '0.875rem', marginBottom: '0.15rem' }}>{nom}</p>
                    <p style={{ fontSize: '0.75rem', color: 'var(--ink-faint)' }}>{role}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section style={{ background: '#fff', padding: 'clamp(3rem, 6vw, 4rem) 0' }}>
        <div className="wrap g2l">
          <p className="label" style={{ paddingTop: '0.2rem' }}>Questions</p>
          <div>
            {[
              ['Facturation', "Sur un budget événement ou formation. Libellé de la facture : Participation à la Journée de l'IA et de l'innovation, 1er mars 2027. TVA non applicable, article 293 B du CGI."],
              ["Changer de participant", "Possible jusqu'à 48h avant, sans frais."],
              ["Annulation", "Remboursement intégral jusqu'à 15 jours avant l'événement, et dans tous les cas si l'événement est annulé par les organisateurs."],
              ["Langue", "Principalement français. La table ronde peut inclure des échanges en anglais."],
              ["Accès", "15 rue Blanche, 75009 Paris. Métro Trinité (ligne 12) ou Saint-Lazare."],
              ["Le soir ?", "TEDxIMT Paris, événement indépendant, billetterie séparée."],
            ].map(([q, r]) => (
              <div key={q as string} style={{ display: 'grid', gridTemplateColumns: '8rem 1fr', gap: '1.5rem', padding: '1rem 0', borderTop: '1px solid var(--border)', fontSize: '0.9rem' }}>
                <span style={{ fontWeight: 600, color: 'var(--ink)' }}>{q as string}</span>
                <span style={{ color: 'var(--ink-muted)' }}>{r as string}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" style={{ background: '#fff', padding: 'clamp(4rem, 8vw, 7rem) 0' }}>
        <div className="wrap g2r">
          <div>
            <p className="label" style={{ marginBottom: '1rem' }}>Recevoir l&rsquo;offre</p>
            <h2 style={{ fontSize: 'clamp(1.75rem, 3vw, 2.25rem)', marginBottom: '1rem', letterSpacing: '-0.025em' }}>
              Réponse sous 48 h
            </h2>
            <p style={{ color: 'var(--ink-muted)', fontSize: '0.9375rem', marginBottom: '1.5rem' }}>
              Remplissez ce formulaire. Nous revenons avec un devis clair et les détails pratiques.
            </p>
            <p style={{ fontSize: '0.875rem', color: 'var(--ink-faint)' }}>contact@union-eleves-imt.org</p>
          </div>
          <div>
            {sent ? (
              <div style={{ padding: '3rem 2rem', background: 'var(--accent-light)', borderLeft: '3px solid var(--accent)', textAlign: 'center' }}>
                <p style={{ fontWeight: 700, fontSize: '1.125rem', marginBottom: '0.5rem', fontFamily: "'Playfair Display', Georgia, serif" }}>Message reçu.</p>
                <p style={{ color: 'var(--ink-muted)', fontSize: '0.9rem' }}>Nous revenons vers vous sous 48 h.</p>
              </div>
            ) : (
              <form onSubmit={submit} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem' }}>
                  <div>
                    <label>Prénom et nom *</label>
                    <input required value={form.nom} onChange={e => setForm({ ...form, nom: e.target.value })} placeholder="Marie Dupont" />
                  </div>
                  <div>
                    <label>Entreprise et poste *</label>
                    <input required value={form.entreprise} onChange={e => setForm({ ...form, entreprise: e.target.value })} placeholder="Entreprise, poste" />
                  </div>
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem' }}>
                  <div>
                    <label>Nombre de personnes</label>
                    <input value={form.nombre} onChange={e => setForm({ ...form, nombre: e.target.value })} placeholder="ex. 3" />
                  </div>
                  <div>
                    <label>Format visé</label>
                    <select value={form.offre} onChange={e => setForm({ ...form, offre: e.target.value })}>
                      <option value="">Sélectionner...</option>
                      <option>Venir à titre individuel</option>
                      <option>Venir avec son équipe</option>
                      <option>Venir et s&apos;impliquer</option>
                      <option>Je ne sais pas encore</option>
                    </select>
                  </div>
                </div>
                <div>
                  <label>Message (optionnel)</label>
                  <textarea rows={3} value={form.message} onChange={e => setForm({ ...form, message: e.target.value })} placeholder="Questions ou précisions..." style={{ resize: 'vertical' }} />
                </div>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '1rem', flexWrap: 'wrap' }}>
                  <button type="submit" className="btn btn-fill" style={{ padding: '0.75rem 1.75rem', opacity: submitting ? 0.6 : 1 }} disabled={submitting}>{submitting ? 'Envoi…' : 'Envoyer'}</button>
                  {submitError && <p style={{ fontSize: '0.8125rem', color: 'var(--accent)', marginTop: '0.5rem' }}>{submitError}</p>}
                  <p style={{ fontSize: '0.75rem', color: 'var(--ink-faint)', maxWidth: '24rem' }}>
                    Données utilisées uniquement pour répondre à votre demande. Aucun partage.
                  </p>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer style={{ background: 'var(--bg-dark)', color: 'rgba(246,241,233,0.5)', padding: '2rem 0' }}>
        <div className="wrap" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem', fontSize: '0.8125rem' }}>
          <span style={{ fontFamily: "'Playfair Display', Georgia, serif", color: 'rgba(246,241,233,0.7)', fontWeight: 600 }}>
            Journée de l&rsquo;IA et de l&rsquo;innovation
          </span>
          <span>Union des élèves de l&rsquo;IMT · Association loi 1901</span>
          <div style={{ display: 'flex', gap: '1.5rem' }}>
            <Link href="/legal" className="link-hover" style={{ color: 'inherit', textDecoration: 'none' }}>Mentions légales</Link>
            <Link href="/privacy" className="link-hover" style={{ color: 'inherit', textDecoration: 'none' }}>Confidentialité</Link>
          </div>
        </div>
      </footer>
    </>
  );
}
