'use client';
import { useState } from 'react';
import { sendContactEmail } from './actions/contact';
import Image from 'next/image';
import Link from 'next/link';
import SchoolTicker from './SchoolTicker';
import Cadrage from './Cadrage';
import Nav from './Nav';
import Footer from './Footer';

type Taille = [number, number];
type Zone = [number, number, number, number];

const SALLE = '/salle.jpg';
const TAILLE_SALLE: Taille = [5760, 3840];

// Table ronde. À chaque intervenant confirmé : ajouter une ligne ici (photo carrée, au moins 480 px de côté).
const INTERVENANTS = [
  { nom: 'Didier Gaultier', fonction: 'Head of Innovation & AI, Orange', photo: '/didier-gaultier.jpg' },
];
// Fauteuil éteint, à côté des intervenants. Mettre '' quand tout le monde est annoncé.
const A_ANNONCER = 'D’autres intervenants annoncés en janvier';

// Programme : trois actes. L'Acte III, vendu aux entreprises (siège au jury), a la scène éclairée et un bouton.
const PROGRAMME: { heure: string; nom: string; titre: string; detail: string; jury?: boolean; image: { src: string; taille: Taille; zone: Zone } }[] = [
  {
    heure: '9h00 à 15h00', nom: 'Acte I', titre: 'Le hackathon', detail: 'Six heures pour construire un prototype. Les Coulisses B2B se tiennent en parallèle.',
    image: { src: SALLE, taille: TAILLE_SALLE, zone: [60, 1690, 760, 720] },
  },
  {
    heure: '15h00 à 17h00', nom: 'Acte II', titre: 'La table ronde', detail: 'Deux heures de débat sur la grande scène.',
    image: { src: SALLE, taille: TAILLE_SALLE, zone: [560, 1690, 700, 720] },
  },
  {
    heure: '17h00 à 18h30', nom: 'Acte III', titre: 'La finale du hackathon', detail: 'Les finalistes sur la grande scène, vos experts au jury, puis la remise des prix.', jury: true,
    image: { src: '/salle-variante.jpg', taille: [1280, 720], zone: [385, 205, 510, 500] },
  },
];

// « offre » doit rester identique aux options du champ « Format visé » du formulaire.
const PACKS: {
  nom: string; offre: string; points: string[]; pied: string; vedette?: boolean;
  image: { src: string; taille: Taille; zone: Zone; alt: string };
}[] = [
  {
    nom: 'Le fauteuil',
    offre: 'Venir à titre individuel',
    points: ['Journée complète', 'Table ronde sur grande scène', 'Rencontres B2B', 'Temps d’échange en fin de journée'],
    pied: 'Facture à votre nom',
    image: { src: SALLE, taille: TAILLE_SALLE, zone: [3900, 2987, 1280, 853], alt: 'Les fauteuils rouges de la Grande Salle' },
  },
  {
    nom: 'Le foyer',
    offre: 'Venir avec son équipe',
    points: ['Rotation libre selon vos agendas', 'Table ronde et Coulisses B2B', 'Rendez-vous ciblés avec les élèves', 'Tarif dégressif par personne'],
    pied: 'Facture au nom de votre entreprise',
    image: { src: '/foyer.jpg', taille: [1024, 683], zone: [52, 0, 847, 683], alt: 'Le Grand Foyer, ses lustres et ses tables' },
  },
  {
    nom: 'La scène',
    offre: "Venir et s'impliquer",
    points: ['Tout ce qui précède', 'Siège au jury du hackathon', 'Coaching des équipes', 'Prise de parole sur scène'],
    pied: 'Places limitées, sur validation',
    vedette: true,
    image: { src: SALLE, taille: TAILLE_SALLE, zone: [536, 1152, 2041, 2136], alt: 'Le bord de scène, le rideau rouge et sa frange dorée' },
  },
];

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
      <Nav
        actif="journee"
        action={<button className="btn btn-fill barre-action" onClick={() => goContact()}>Recevoir l&rsquo;offre</button>}
      />

      {/* HERO */}
      <section style={{ position: 'relative', minHeight: '100dvh', display: 'flex', flexDirection: 'column', justifyContent: 'flex-end', paddingTop: '5rem', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', inset: 0 }}>
          <Image src="/salle.jpg" alt="Grande Salle du Théâtre de Paris, fauteuils rouges et balcons dorés" fill sizes="100vw" style={{ objectFit: 'cover', objectPosition: 'center' }} unoptimized priority />
          <div className="hero-voile" />
        </div>
        <div className="wrap" style={{ position: 'relative', zIndex: 1, width: '100%', paddingBottom: 'clamp(3rem, 7vw, 5rem)' }}>
          <p className="hero-date">Lundi 1er mars 2027, Théâtre&nbsp;de&nbsp;Paris</p>
          <h1 style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: 'clamp(2.75rem, 9vw, 8rem)', fontWeight: 700, letterSpacing: '-0.03em', lineHeight: 0.9, color: '#F6F1E9', marginBottom: '2rem' }}>
            Journée<br />
            <span style={{ color: 'var(--gold)' }}>de l&rsquo;IA</span><br />
            &amp; Innovation
          </h1>
          <p style={{ fontSize: 'clamp(0.9375rem, 1.5vw, 1.125rem)', color: 'rgba(246,241,233,0.72)', maxWidth: '44ch', lineHeight: 1.65, marginBottom: '2.5rem' }}>
            Hackathon, rencontres B2B et table ronde : entreprises et élèves ingénieurs réunis autour de l&rsquo;IA.
          </p>
          <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
            <a href="#offres" style={{ background: '#F6F1E9', border: '2px solid #F6F1E9', color: '#141110', padding: '0.875rem 2rem', fontSize: '0.9rem', fontWeight: 700, cursor: 'pointer', textDecoration: 'none', display: 'inline-flex', alignItems: 'center', letterSpacing: '0.03em' }}>
              Voir les offres
            </a>
          </div>
        </div>
      </section>

      {/* TICKER */}
      <SchoolTicker />

      {/* LA JOURNÉE */}
      <section style={{ background: 'var(--bg)', padding: 'clamp(3.5rem, 7vw, 7rem) 0' }}>
        <div className="wrap" style={{ marginBottom: '3rem' }}>
          <h2 className="titre">La journée</h2>
        </div>
        <div className="g3 wrap" style={{ gap: 0 }}>
          {[
            {
              image: { src: '/mezzanine.jpg', taille: [5760, 3840] as Taille, zone: [900, 300, 4600, 3450] as Zone, alt: 'Le Grand Foyer du Théâtre de Paris vu de la mezzanine' },
              label: 'Matin',
              title: 'Le hackathon',
              text: 'Des équipes d’étudiants construisent un prototype en six heures. Vos experts les coachent et siègent au jury.',
              lien: { href: '/hackathon', texte: 'Étudiant à Paris ? Le hackathon est ouvert à tous.' },
            },
            {
              image: { src: '/photos/coulisses.jpg', taille: [1280, 853] as Taille, zone: [130, 0, 1010, 853] as Zone, alt: 'Des professionnels discutent, un verre à la main' },
              label: 'Toute la journée',
              title: 'Les Coulisses',
              text: 'Le Grand Foyer et la Mezzanine accueillent les rencontres B2B : rendez-vous ciblés entre décideurs, experts et élèves.',
            },
            {
              image: { src: '/scene-table-ronde.jpg', taille: [8192, 5464] as Taille, zone: [1632, 2445, 3392, 2544] as Zone, alt: 'Quatre intervenants en table ronde sur la scène du Théâtre de Paris, lors du Tech.Rocks Summit 2024' },
              credit: 'Photo : Tech.Rocks Summit 2024',
              label: 'Après-midi',
              title: 'La table ronde',
              text: 'Un débat sur l’IA en entreprise sur la grande scène, avec Didier Gaultier (Orange) et d’autres intervenants annoncés en janvier.',
            },
          ].map(({ image, label, title, text, lien, credit }) => (
            <div key={title}>
              <div style={{ position: 'relative', aspectRatio: '4/3', overflow: 'hidden' }}>
                <Cadrage {...image} />
                {credit && <span className="credit">{credit}</span>}
              </div>
              <div style={{ padding: '1.75rem 1.5rem 2.5rem', background: 'var(--bg)' }}>
                <p className="moment">{label}</p>
                <h3 style={{ fontSize: '1.5rem', marginBottom: '0.75rem' }}>{title}</h3>
                <p style={{ fontSize: '1rem', color: 'var(--ink-muted)', lineHeight: 1.6 }}>{text}</p>
                {lien && <Link href={lien.href} className="lien-etudiant">{lien.texte}</Link>}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* PROGRAMME */}
      <section className="programme">
        <div className="wrap">
          <h2 className="titre">Le programme en trois actes</h2>
          <ol className="frise">
            {PROGRAMME.map(({ heure, nom, titre, detail, jury, image }) => (
              <li key={nom} className={jury ? 'acte acte-jury' : 'acte'}>
                <Cadrage {...image} />
                <p className="acte-heure">{heure}</p>
                <h3>{nom}</h3>
                <p className="acte-titre">{titre}</p>
                <p className="acte-detail">{detail}</p>
                {jury && <button onClick={() => goContact("Venir et s'impliquer")} className="btn btn-clair">Rejoindre le jury</button>}
              </li>
            ))}
          </ol>
          <p className="soir">
            <strong>Le soir, au même endroit</strong>
            <span>TEDxIMT Paris, événement indépendant, billetterie séparée.</span>
            <a href="https://tedximtparis.com">tedximtparis.com</a>
          </p>
        </div>
      </section>

      {/* TABLE RONDE */}
      <section id="table-ronde" className="tr">
        <div className="wrap tr-grille">
          <div className="tr-texte">
            <h2>L&rsquo;IA en entreprise&nbsp;: entre ambition et terrain</h2>
            <p>
              Deux heures de débat sur la grande scène, de&nbsp;15h&nbsp;à&nbsp;17h. Vous menez un projet d&rsquo;IA dans votre entreprise&nbsp;? Venez en débattre sur scène.
            </p>
            <button onClick={() => goContact("Venir et s'impliquer")} className="btn btn-clair">
              Demander un siège sur scène
            </button>
          </div>
          <ul className="plateau">
            {INTERVENANTS.map(({ nom, fonction, photo }) => (
              <li key={nom} className="intervenant">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={photo} alt={`Portrait de ${nom}`} />
                <h3>{nom}</h3>
                <p>{fonction}</p>
              </li>
            ))}
            {A_ANNONCER && (
              <li className="siege siege-eteint">
                <Cadrage src={SALLE} taille={TAILLE_SALLE} zone={[4270, 3050, 290, 560]} />
                <p>{A_ANNONCER}</p>
              </li>
            )}
            <li className="siege">
              <Cadrage src={SALLE} taille={TAILLE_SALLE} zone={[4610, 3110, 290, 560]} />
              <p>Et pourquoi pas&nbsp;vous&nbsp;?</p>
            </li>
          </ul>
        </div>
      </section>

      {/* OFFRES */}
      <section id="offres" className="packs">
        <div className="wrap">
          <div className="packs-grille">
            <div className="packs-tete">
              <h2 className="titre">Trois façons de venir</h2>
              <p>Tarifs communiqués sous 48 h. Une participation réglée sur budget événement ou formation.</p>
            </div>
            {PACKS.map(({ nom, offre, points, pied, vedette, image }) => (
              <article key={nom} className={vedette ? 'pack pack-vedette' : 'pack'}>
                <div className="pack-photo">
                  <Cadrage {...image} />
                </div>
                <div className="pack-corps">
                  <h3>{nom}</h3>
                  <p className="pack-offre">{offre.replace("'", '\u2019')}</p>
                  <ul>
                    {points.map(point => <li key={point}>{point}</li>)}
                  </ul>
                  <p className="pack-pied">{pied}</p>
                  <button onClick={() => goContact(offre)} className={vedette ? 'btn btn-clair' : 'btn btn-fill'}>
                    Recevoir l&rsquo;offre
                  </button>
                </div>
              </article>
            ))}
          </div>
          <p className="packs-legal">Association loi 1901. TVA non applicable, article 293 B du CGI.</p>
        </div>
      </section>

      {/* LIEU */}
      <section style={{ background: 'var(--bg)', padding: 'clamp(3rem, 6vw, 5rem) 0' }}>
        <div className="wrap">
          <h2 className="titre" style={{ marginBottom: '2.25rem' }}>Le lieu</h2>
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
              <h3 style={{ fontSize: 'clamp(1.5rem, 3vw, 2rem)', marginBottom: '1.5rem' }}>Théâtre de Paris</h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                {[
                  ['Adresse', '15 rue Blanche, 75009 Paris'],
                  ['Accès', 'Métro Trinité (12) ou Saint-Lazare (3, 12, 13)'],
                  ['Capacité', 'Grande Salle de 1 100 places'],
                  ['B2B', 'Grand Foyer & Mezzanine toute la journée'],
                  ['Horaires', '9h00 à 18h30'],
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
      <section className="soutien">
        <div className="wrap">
          <p>Avec le soutien de</p>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/orange.svg" alt="Orange" />
        </div>
      </section>

      {/* ORGANISATEURS */}
      <section className="organisateurs">
        <div className="wrap">
          <p className="organisateurs-label">Organisé par</p>
          <h2>L&rsquo;Union des élèves de l&rsquo;IMT</h2>
          <p>Association étudiante indépendante (loi 1901), avec des élèves des écoles du réseau des Mines et des Télécoms.</p>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" style={{ background: '#fff', padding: 'clamp(4rem, 8vw, 7rem) 0' }}>
        <div className="wrap g2r">
          <div>
            <h2 className="titre">Recevoir l&rsquo;offre</h2>
            <p style={{ color: 'var(--ink-muted)', fontSize: '1.0625rem', margin: '1.25rem 0 1.5rem' }}>
              Réponse sous 48 h, avec un devis clair et les détails pratiques.
            </p>
            <p style={{ fontSize: '0.875rem', color: 'var(--ink-faint)' }}>contact@union-eleves-imt.org</p>
            <Link href="/questions" className="lien-discret">Facturation, annulation : voir les questions</Link>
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

      <Footer />
    </>
  );
}
