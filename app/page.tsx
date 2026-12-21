'use client';
import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import SchoolTicker from './SchoolTicker';



export default function Home() {
  const [form, setForm] = useState({ nom: '', entreprise: '', nombre: '', offre: '', message: '' });
  const [sent, setSent] = useState(false);

  const submit = async (e: React.FormEvent) => { e.preventDefault(); setSent(true); };
  const goContact = (offre?: string) => {
    if (offre) setForm(f => ({ ...f, offre }));
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      {/* NAV */}
      <nav style={{ position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100, background: 'rgba(246,241,233,0.97)', backdropFilter: 'blur(8px)', borderBottom: '1px solid var(--border)', padding: '0.875rem 0' }}>
        <div className="wrap" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <span style={{ fontWeight: 700, fontSize: '0.9375rem', letterSpacing: '-0.01em', fontFamily: "'Playfair Display', Georgia, serif" }}>Journée de l'IA et de l'innovation</span>
          <button className="btn btn-fill" onClick={() => goContact()} style={{ padding: '0.5rem 1.125rem', fontSize: '0.8125rem' }}>
            Recevoir l&rsquo;offre
          </button>
        </div>
      </nav>

      {/* HERO */}
      <section style={{ position: 'relative', minHeight: '100dvh', display: 'flex', flexDirection: 'column', justifyContent: 'flex-end', paddingTop: '5rem', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', inset: 0 }}>
          <Image src="/salle.jpg" alt="Grande Salle du Théâtre de Paris, fauteuils rouges et balcons" fill sizes="100vw" style={{ objectFit: 'cover', objectPosition: 'center' }} unoptimized priority />
          <div style={{ position: 'absolute', inset: 0, background: 'rgba(20,17,16,0.55)' }} />
        </div>
        <div className="wrap" style={{ position: 'relative', zIndex: 1, paddingBottom: '5rem' }}>
          <p style={{ fontSize: '0.75rem', fontWeight: 700, letterSpacing: '0.16em', textTransform: 'uppercase', color: 'var(--gold)', marginBottom: '1.5rem', fontFamily: 'Inter, sans-serif' }}>
            Lundi 1er mars 2027 &nbsp;&middot;&nbsp; Théâtre de Paris
          </p>
          <h1 style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: 'clamp(4rem, 12vw, 9rem)', fontWeight: 700, letterSpacing: '-0.02em', lineHeight: 0.9, color: '#F6F1E9', marginBottom: '2rem', maxWidth: '12ch' }}>
            Journée de l'IA et de l'innovation
          </h1>
          <p style={{ fontSize: 'clamp(1rem, 1.5vw, 1.1875rem)', color: 'rgba(246,241,233,0.75)', maxWidth: '44ch', lineHeight: 1.65, marginBottom: '2.5rem', fontFamily: 'Inter, sans-serif' }}>
            Un hackathon, des rencontres B2B et une table ronde sur la grande scène du Théâtre de Paris. Une journée où entreprises et élèves ingénieurs se rencontrent autour de l&rsquo;IA.
          </p>
          <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
            <a href="#offres" style={{ background: '#F6F1E9', border: '2px solid #F6F1E9', color: '#141110', padding: '0.75rem 1.5rem', fontSize: '0.9rem', fontWeight: 700, cursor: 'pointer', textDecoration: 'none', display: 'inline-flex', alignItems: 'center', fontFamily: 'Inter, sans-serif' }}>
              Voir les offres
            </a>
            <button onClick={() => goContact()} style={{ background: 'transparent', border: '2px solid rgba(246,241,233,0.4)', color: '#F6F1E9', padding: '0.75rem 1.5rem', fontSize: '0.9rem', fontWeight: 600, cursor: 'pointer', fontFamily: 'Inter, sans-serif' }}>
              Recevoir l&rsquo;offre
            </button>
          </div>
        </div>
      </section>

      {/* TICKER ÉCOLES */}
      <SchoolTicker />

      {/* TROIS ACTES */}
      <section style={{ background: 'var(--bg)', padding: '7rem 0', borderBottom: '1px solid var(--border)' }}>
        <div className="wrap">
          <p className="label" style={{ marginBottom: '1.5rem' }}>La journée</p>
          <h2 style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', marginBottom: '4rem', letterSpacing: '-0.02em' }}>
            Une journée en trois actes
          </h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '0' }}>
            {[
              {
                img: '/hackathon.jpg',
                alt: 'Des équipes d\'élèves au travail lors d\'un hackathon',
                label: 'Acte I · Le matin',
                title: 'Le hackathon',
                text: "Des équipes d'élèves ingénieurs construisent un prototype en trois heures et demie. Vos experts les coachent et siègent au jury.",
              },
              {
                img: '/hackathon.jpg',
                alt: 'Le Grand Foyer du Théâtre de Paris éclairé, avec des professionnels en discussion',
                label: 'Toute la journée',
                title: 'Les Coulisses',
                text: "Le Grand Foyer et la Mezzanine accueillent les rencontres B2B : rendez-vous ciblés entre décideurs, experts et élèves.",
              },
              {
                img: '/hackathon.jpg',
                alt: 'La scène du Théâtre de Paris avec trois fauteuils et des intervenants',
                label: "Acte II · L'après-midi",
                title: 'La table ronde',
                text: "Un débat sur l'IA en entreprise, sur la grande scène, avec Didier Gaultier (Orange) et d'autres intervenants annoncés en janvier.",
              },
            ].map(({ img, alt, label, title, text }) => (
              <div key={title} style={{ borderLeft: '1px solid var(--border)', paddingLeft: '0' }}>
                <div style={{ position: 'relative', aspectRatio: '4/3', overflow: 'hidden' }}>
                  <Image src={img} alt={alt} fill sizes="33vw" style={{ objectFit: 'cover' }} unoptimized loading="lazy" />
                  <div style={{ position: 'absolute', inset: 0, background: 'rgba(20,17,16,0.15)' }} />
                </div>
                <div style={{ padding: '1.5rem 1.5rem 2rem' }}>
                  <p className="label" style={{ marginBottom: '0.75rem' }}>{label}</p>
                  <h3 style={{ fontSize: '1.25rem', marginBottom: '0.75rem', fontFamily: "'Playfair Display', Georgia, serif" }}>{title}</h3>
                  <p style={{ fontSize: '0.9rem', color: 'var(--ink-muted)', lineHeight: 1.65 }}>{text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PROGRAMME */}
      <section style={{ background: '#fff', padding: '4rem 0', borderBottom: '1px solid var(--border)' }}>
        <div className="wrap">
          <p className="label" style={{ marginBottom: '2rem' }}>Programme</p>
          <table style={{ width: '100%', borderCollapse: 'collapse', maxWidth: '640px' }}>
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
                  <td style={{ padding: '0.9rem 1.5rem 0.9rem 0', fontSize: '0.8125rem', color: h ? 'var(--accent)' : 'var(--ink-faint)', fontWeight: 600, whiteSpace: 'nowrap', verticalAlign: 'top' }}>{t as string}</td>
                  <td style={{ padding: '0.9rem 0', fontSize: '0.9375rem', color: h ? 'var(--ink)' : 'var(--ink-muted)', fontWeight: h ? 600 : 400 }}>{l as string}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p style={{ marginTop: '1.5rem', fontSize: '0.8125rem', color: 'var(--ink-faint)', borderLeft: '2px solid var(--border)', paddingLeft: '1rem' }}>
            Le soir, au même endroit : TEDxIMT Paris, événement indépendant, billetterie séparée.{' '}
            <a href="https://tedximtparis.com" style={{ color: 'var(--accent)' }}>tedximtparis.com</a>
          </p>
        </div>
      </section>

      {/* TABLE RONDE */}
      <section style={{ background: 'var(--accent-light)', padding: '6rem 0', borderBottom: '1px solid var(--border)' }}>
        <div className="wrap">
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4rem', alignItems: 'start' }}>
            <div style={{ position: 'relative', aspectRatio: '3/4', overflow: 'hidden' }}>
              <Image src="/scene-table-ronde.jpg" alt="La scène du Théâtre de Paris lors d'un débat" fill sizes="50vw" style={{ objectFit: 'cover' }} unoptimized loading="lazy" />
              <div style={{ position: 'absolute', inset: 0, background: 'rgba(20,17,16,0.1)' }} />
            </div>
            <div>
              <p className="label" style={{ marginBottom: '1rem' }}>Acte II &middot; 15h à 17h</p>
              <h2 style={{ fontSize: 'clamp(1.5rem, 3vw, 2rem)', marginBottom: '1rem', letterSpacing: '-0.02em' }}>
                L&rsquo;IA en entreprise : entre ambition et terrain
              </h2>
              <p style={{ color: 'var(--ink-muted)', fontSize: '0.9375rem', marginBottom: '2rem' }}>
                Deux heures de débat sur la grande scène, devant la salle. Intervenants annoncés en janvier.
              </p>
              <div style={{ background: '#fff', padding: '1.25rem', borderLeft: '3px solid var(--accent)', marginBottom: '1.5rem', display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
                <div style={{ width: '48px', height: '48px', borderRadius: '50%', background: 'var(--border)', flexShrink: 0, overflow: 'hidden', position: 'relative' }}>
                  <Image src="/didier-gaultier.jpg" alt="Portrait de Didier Gaultier, Head of Innovation & AI, Orange" fill style={{ objectFit: 'cover' }} unoptimized />
                </div>
                <div>
                  <p style={{ fontSize: '0.6875rem', fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--accent)', marginBottom: '0.3rem' }}>Confirmé</p>
                  <p style={{ fontWeight: 700, fontSize: '1rem', marginBottom: '0.15rem', fontFamily: "'Playfair Display', Georgia, serif" }}>Didier Gaultier</p>
                  <p style={{ color: 'var(--ink-muted)', fontSize: '0.875rem' }}>Head of Innovation & AI, Orange</p>
                </div>
              </div>
              <button onClick={() => goContact('Venir et s\'impliquer')} className="btn btn-accent" style={{ fontSize: '0.875rem' }}>
                Demander un siège sur scène
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* OFFRES */}
      <section id="offres" style={{ background: 'var(--bg)', padding: '7rem 0', borderBottom: '1px solid var(--border)' }}>
        <div className="wrap">
          <p className="label" style={{ marginBottom: '1rem' }}>Participer</p>
          <h2 style={{ fontSize: 'clamp(2rem, 4vw, 2.75rem)', marginBottom: '1rem', letterSpacing: '-0.025em' }}>
            Trois façons de venir
          </h2>
          <p style={{ color: 'var(--ink-muted)', fontSize: '0.9rem', maxWidth: '44rem', marginBottom: '0.75rem' }}>
            Tarifs communiqués sur demande, sous 48 h. Une participation, réglée sur un budget événement ou formation : pas de partenariat, pas de stand.
          </p>
          <p style={{ fontSize: '0.8125rem', color: 'var(--ink-faint)', marginBottom: '3.5rem' }}>
            Association loi 1901. TVA non applicable, article 293 B du CGI.
          </p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 0 }}>
            {[
              {
                title: 'Venir à titre individuel',
                items: ['Journée complète', 'Table ronde', 'Rencontres B2B', "Temps d'échange en fin de journée"],
                note: 'Facture à votre nom.',
                offre: 'Venir à titre individuel',
              },
              {
                title: 'Venir avec son équipe',
                items: ['Rotation libre selon vos agendas', 'Table ronde et Coulisses B2B', 'Rendez-vous ciblés avec les élèves', 'Tarif dégressif par personne'],
                note: 'Facture au nom de votre entreprise.',
                offre: 'Venir avec son équipe',
                accent: true,
              },
              {
                title: "Venir et s'impliquer",
                items: ['Tout ce qui précède', 'Siège au jury du hackathon', 'Coaching des équipes', 'Prise de parole sur scène'],
                note: 'Places limitées, sur validation. Votre logo parmi les entreprises présentes.',
                offre: "Venir et s'impliquer",
              },
            ].map(({ title, items, note, offre, accent }) => (
              <div key={title} style={{ padding: '2rem 0', borderTop: `2px solid ${accent ? 'var(--accent)' : 'var(--border)'}` }}>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr auto', gap: '2rem', alignItems: 'start' }}>
                  <div>
                    <p style={{ fontWeight: 700, fontSize: '1.125rem', marginBottom: '0.75rem', fontFamily: "'Playfair Display', Georgia, serif" }}>{title}</p>
                    <ul style={{ margin: '0 0 0.75rem', padding: 0, listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.3rem' }}>
                      {items.map(it => (
                        <li key={it} style={{ fontSize: '0.875rem', color: 'var(--ink-muted)', display: 'flex', gap: '0.5rem' }}>
                          <span style={{ color: 'var(--gold)' }}>·</span> {it}
                        </li>
                      ))}
                    </ul>
                    <p style={{ fontSize: '0.8125rem', color: 'var(--ink-faint)' }}>{note}</p>
                  </div>
                  <button onClick={() => goContact(offre)} className="btn btn-fill" style={{ fontSize: '0.8125rem', padding: '0.6rem 1.125rem', whiteSpace: 'nowrap', flexShrink: 0 }}>
                    Recevoir l&rsquo;offre
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* LIEU */}
      <section style={{ background: '#fff', padding: '5rem 0', borderBottom: '1px solid var(--border)' }}>
        <div className="wrap">
          <p className="label" style={{ marginBottom: '2rem' }}>Le lieu</p>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1px', background: 'var(--border)', marginBottom: '2.5rem' }}>
            {[
              { img: '/facade.jpg', alt: 'Façade du Théâtre de Paris, rue Blanche' },
              { img: '/salle-variante.jpg', alt: 'Grande Salle du Théâtre de Paris, fauteuils rouges et balcons' },
              { img: '/foyer.jpg', alt: 'Grand Foyer éclairé du Théâtre de Paris' },
              { img: '/mezzanine.jpg', alt: 'Mezzanine du Théâtre de Paris' },
            ].map(({ img, alt }) => (
              <div key={alt} style={{ position: 'relative', aspectRatio: '4/3', overflow: 'hidden', background: '#eee' }}>
                <Image src={img} alt={alt} fill sizes="50vw" style={{ objectFit: 'cover' }} unoptimized loading="lazy" />
              </div>
            ))}
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem' }}>
            <div>
              <h2 style={{ fontSize: 'clamp(1.5rem, 3vw, 2rem)', marginBottom: '1.25rem' }}>Théâtre de Paris</h2>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                {[
                  ['Adresse', '15 rue Blanche, 75009 Paris'],
                  ['Accès', 'Métro Trinité (12) ou Saint-Lazare (3, 12, 13)'],
                  ['Capacité', 'Grande Salle de 1 100 places'],
                  ['B2B', 'Grand Foyer & Mezzanine toute la journée'],
                  ['Horaires', '9h30 à 18h30'],
                  ['Accessibilité', 'Théâtre accessible aux personnes à mobilité réduite (PMR)'],
                ].map(([k, v]) => (
                  <div key={k as string} style={{ display: 'flex', gap: '1.5rem', fontSize: '0.9rem' }}>
                    <span style={{ color: 'var(--gold)', minWidth: '7rem', fontWeight: 600 }}>{k as string}</span>
                    <span style={{ color: 'var(--ink-muted)' }}>{v as string}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PARTENAIRES */}
      <section style={{ background: 'var(--bg)', padding: '3rem 0', borderBottom: '1px solid var(--border)' }}>
        <div className="wrap" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '3rem' }}>
          <div>
            <p style={{ fontSize: '0.6875rem', fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--ink-faint)', marginBottom: '1.25rem' }}>Avec le soutien de</p>
            <div style={{ display: 'flex', gap: '2.5rem', alignItems: 'center', flexWrap: 'wrap' }}>
              <img src="/artefact.png" alt="Artefact" style={{ height: '28px', width: 'auto', objectFit: 'contain' }} />
              {/* Logo Orange : à fournir par Orange. En attendant : */}
              <span style={{ fontSize: '1.25rem', fontWeight: 700, color: '#FF7900', letterSpacing: '-0.01em', fontFamily: "'Playfair Display', Georgia, serif" }}>Orange</span>
            </div>
          </div>
          {/* "Entreprises présentes" masqué tant qu'aucune entreprise ne figure */}
        </div>
      </section>

      {/* ORGANISATEURS */}
      <section style={{ background: '#fff', padding: '3.5rem 0', borderBottom: '1px solid var(--border)' }}>
        <div className="wrap" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '3rem', alignItems: 'start' }}>
          <div style={{ position: 'relative', aspectRatio: '3/2', overflow: 'hidden' }}>
            {/* À remplacer par equipe.jpg */}
            <Image src="/hackathon.jpg" alt="L'équipe organisatrice de la Journée de l'IA et de l'innovation" fill sizes="50vw" style={{ objectFit: 'cover' }} unoptimized loading="lazy" />
          </div>
          <div>
            <p style={{ fontSize: '0.6875rem', fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--ink-faint)', marginBottom: '1rem' }}>Organisateurs</p>
            <p style={{ fontSize: '0.9375rem', color: 'var(--ink-muted)', marginBottom: '1.5rem', lineHeight: 1.65 }}>
              Journée de l'IA et de l'innovation est organisée par l&rsquo;Union des élèves de l&rsquo;IMT, association étudiante indépendante (loi 1901), avec des élèves issus des écoles du réseau des Mines et des Télécoms.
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
      </section>

      {/* FAQ */}
      <section style={{ background: 'var(--bg)', padding: '4rem 0', borderBottom: '1px solid var(--border)' }}>
        <div className="wrap" style={{ display: 'grid', gridTemplateColumns: '14rem 1fr', gap: '4rem' }}>
          <p className="label" style={{ paddingTop: '0.2rem' }}>Questions</p>
          <div>
            {[
              ['Facturation', "Sur un budget événement ou formation. Libellé de la facture : Participation à Journée de l'IA et de l'innovation, 1er mars 2027. TVA non applicable, article 293 B du CGI."],
              ["Changer de participant", "Possible jusqu'à 48h avant, sans frais."],
              ["Annulation", "Remboursement intégral jusqu'à 15 jours avant l'événement, et dans tous les cas si l'événement est annulé par les organisateurs."],
              ["Langue", "Principalement français. La table ronde peut inclure des échanges en anglais."],
              ["Accès", "15 rue Blanche, 75009 Paris. Métro Trinité (ligne 12) ou Saint-Lazare."],
              ["Le soir ?", "TEDxIMT Paris, événement indépendant, billetterie séparée."],
            ].map(([q, r]) => (
              <div key={q as string} style={{ display: 'grid', gridTemplateColumns: '10rem 1fr', gap: '2rem', padding: '1rem 0', borderTop: '1px solid var(--border)', fontSize: '0.9rem' }}>
                <span style={{ fontWeight: 600, color: 'var(--ink)' }}>{q as string}</span>
                <span style={{ color: 'var(--ink-muted)' }}>{r as string}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" style={{ background: '#fff', padding: '7rem 0' }}>
        <div className="wrap" style={{ display: 'grid', gridTemplateColumns: '1fr 1.4fr', gap: '5rem', alignItems: 'start' }}>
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
              <div style={{ padding: '3rem', background: 'var(--accent-light)', borderLeft: '3px solid var(--accent)', textAlign: 'center' }}>
                <p style={{ fontWeight: 700, fontSize: '1.125rem', marginBottom: '0.5rem', fontFamily: "'Playfair Display', Georgia, serif" }}>Message reçu.</p>
                <p style={{ color: 'var(--ink-muted)', fontSize: '0.9rem' }}>Nous revenons vers vous sous 48 h.</p>
              </div>
            ) : (
              <form onSubmit={submit} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                  <div>
                    <label>Prénom et nom *</label>
                    <input required value={form.nom} onChange={e => setForm({ ...form, nom: e.target.value })} placeholder="Marie Dupont" />
                  </div>
                  <div>
                    <label>Entreprise et poste *</label>
                    <input required value={form.entreprise} onChange={e => setForm({ ...form, entreprise: e.target.value })} placeholder="Entreprise, poste" />
                  </div>
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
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
                  <button type="submit" className="btn btn-fill" style={{ padding: '0.75rem 1.75rem' }}>Envoyer</button>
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
          <span style={{ fontFamily: "'Playfair Display', Georgia, serif", color: 'rgba(246,241,233,0.7)', fontWeight: 600 }}>Journée de l'IA et de l'innovation</span>
          <span>Union des élèves de l&rsquo;IMT · Association loi 1901</span>
          <div style={{ display: 'flex', gap: '1.5rem' }}>
            <Link href="/legal" style={{ color: 'inherit', textDecoration: 'none' }}>Mentions légales</Link>
            <Link href="/privacy" style={{ color: 'inherit', textDecoration: 'none' }}>Confidentialité</Link>
          </div>
        </div>
      </footer>
    </>
  );
}
