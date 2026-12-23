'use client';
import { useState } from 'react';
import { sendContactEmail } from './actions/contact';
import Image from 'next/image';
import Link from 'next/link';
import SchoolTicker from './SchoolTicker';
import Cadrage from './Cadrage';
import Nav from './Nav';
import Footer from './Footer';
import { archivo } from './polices';
import './decoupe.css';

type Taille = [number, number];
type Zone = [number, number, number, number];

const SALLE = '/salle.jpg';
const TAILLE_SALLE: Taille = [5760, 3840];

// Le mot « hackathon » en lettres découpées, comme sur sa page : [lettre, papier, police, rotation en degrés]
const DECOUPE: [string, string, string, number][][] = [
  [['H', 'jaune', 'large', -5], ['A', 'noir', 'theatre', 4], ['C', 'rose', 'serree', -3], ['K', 'blanc', 'theatre', 5]],
  [['A', 'blanc', 'large', 3], ['T', 'jaune', 'theatre', -4], ['H', 'noir', 'serree', 3], ['O', 'rose', 'large', -3], ['N', 'jaune', 'theatre', 4]],
];

// Table ronde. À chaque intervenant confirmé : ajouter une ligne ici (photo carrée, au moins 480 px de côté).
const INTERVENANTS = [
  { nom: 'Didier Gaultier', fonction: 'Head of Innovation & AI, Orange', photo: '/didier-gaultier.jpg' },
];
// Fauteuil éteint, à côté des intervenants. Mettre '' quand tout le monde est annoncé.
const A_ANNONCER = 'D’autres intervenants annoncés en janvier';

// Programme : trois actes. L'Acte III, vendu aux entreprises (siège au jury), a la scène éclairée et un bouton.
const PROGRAMME: { heure: string; nom: string; titre: string; detail: string; jury?: boolean; image: { src: string; taille: Taille; zone: Zone } }[] = [
  {
    heure: '9h00 à 15h00', nom: 'Acte I', titre: 'Le hackathon', detail: 'Un prototype en six heures. Les Coulisses B2B en parallèle.',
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

      {/* EN-TÊTE : la salle, et un petit carton avec l'essentiel */}
      <section className="salon">
        <Image src="/salle.jpg" alt="Grande Salle du Théâtre de Paris, fauteuils rouges et balcons dorés" fill sizes="100vw" style={{ objectFit: 'cover', objectPosition: 'center' }} unoptimized priority />
        <div className="wrap">
          <div className="carton">
            <h1>Journée de&nbsp;l&rsquo;IA<br />et de l&rsquo;innovation</h1>
            <p>Lundi 1<sup>er</sup>&nbsp;mars&nbsp;2027, Théâtre&nbsp;de&nbsp;Paris</p>
            <a href="#offres" className="btn btn-fill">Voir les offres</a>
          </div>
        </div>
      </section>

      {/* TICKER */}
      <SchoolTicker />

      {/* LA JOURNÉE : trois loges d'un théâtre à l'italienne. Le corporate au centre, la table ronde à droite,
          et le hackathon, à gauche, qui ne respecte pas le cadre. */}
      <section className={`loges ${archivo.variable}`}>
        <div className="wrap">
          <h2 className="titre">La journée</h2>
          <div className="loges-grille">
            <article className="loge loge-coulisses">
              <div className="loge-arche">
                <Cadrage src="/photos/rencontres.jpg" taille={[2372, 1252]} zone={[1130, 40, 880, 1180]} alt="Un homme en costume trois pièces rit avec d’autres invités lors d’une réception" />
              </div>
              <div className="loge-texte">
                <p className="moment">Toute la journée</p>
                <h3>Les Coulisses</h3>
                <p>Au Grand Foyer et à la Mezzanine, sous les lustres, les décideurs rencontrent des experts et des élèves ingénieurs, sur rendez-vous ciblés.</p>
              </div>
            </article>
            <article className="loge loge-hackathon">
              <div className="loge-arche">
                <Cadrage src="/mezzanine.jpg" taille={[5760, 3840]} zone={[2350, 650, 2300, 3050]} />
              </div>
              <h3>
                <span className="hk-lu">Le hackathon</span>
                {DECOUPE.map((mot, i) => (
                  <span key={i} className="loge-mot" aria-hidden="true">
                    {mot.map(([lettre, papier, police, r], j) => (
                      <span key={j} className={`hk-lettre hk-${papier} hk-${police}`} style={{ transform: `rotate(${r}deg)` }}>{lettre}</span>
                    ))}
                  </span>
                ))}
              </h3>
              <div className="loge-texte">
                <p className="moment">Matin</p>
                <p>Des équipes d&rsquo;étudiants construisent un prototype en six heures. Vos experts les coachent et siègent au jury.</p>
                <Link href="/hackathon">Étudiant à Paris ? C&rsquo;est ouvert à tous.</Link>
              </div>
            </article>
            <article className="loge loge-table">
              <div className="loge-arche">
                <Cadrage src="/scene-table-ronde.jpg" taille={[8192, 5464]} zone={[3330, 2560, 1640, 2180]} alt="Deux intervenants en table ronde sur la scène du Théâtre de Paris, lors du Tech.Rocks Summit 2024" />
              </div>
              <div className="loge-texte">
                <p className="moment">Après-midi</p>
                <h3>La table ronde</h3>
                <p>Un débat sur l&rsquo;IA en entreprise sur la grande scène, avec Didier Gaultier (Orange) et d&rsquo;autres intervenants annoncés en janvier.</p>
                <p className="loge-credit">Photo : Tech.Rocks Summit 2024</p>
              </div>
            </article>
          </div>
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
        </div>
      </section>

      {/* LIEU */}
      <section className="lieu">
        <div className="wrap">
          <div className="lieu-tete">
            <h2 className="titre">Le Théâtre de Paris</h2>
            <p>Un théâtre à l&rsquo;italienne de 1&nbsp;100&nbsp;places, inauguré en 1891 dans le 9<sup>e</sup>&nbsp;arrondissement.</p>
          </div>
          <div className="lieu-photos">
            {[
              { img: '/salle-variante.jpg', alt: 'Grande Salle du Théâtre de Paris vue de face, rideau rouge' },
              { img: '/facade.jpg', alt: 'Façade du Théâtre de Paris, 15 rue Blanche' },
              { img: '/foyer.jpg', alt: 'Grand Foyer éclairé du Théâtre de Paris' },
              { img: '/mezzanine.jpg', alt: 'Vue depuis la mezzanine du Théâtre de Paris' },
            ].map(({ img, alt }) => (
              <div key={img}>
                <Image src={img} alt={alt} fill sizes="(max-width:900px) 100vw, 66vw" style={{ objectFit: 'cover' }} unoptimized loading="lazy" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" style={{ background: 'var(--zinc)', padding: 'clamp(4rem, 8vw, 7rem) 0' }}>
        <div className="wrap g2r">
          <div>
            <h2 className="titre">Recevoir l&rsquo;offre</h2>
            <p style={{ color: 'var(--ink-muted)', fontSize: '1.0625rem', margin: '1.25rem 0 1.5rem' }}>
              Réponse sous 48 h, avec un devis clair et les détails pratiques.
            </p>
            <p style={{ fontSize: '0.875rem', color: 'var(--ink-muted)' }}>contact@union-eleves-imt.org</p>
            <Link href="/questions" className="lien-discret">Accès, facturation, annulation : voir les questions</Link>
          </div>
          <div>
            {sent ? (
              <div style={{ padding: '3rem 2rem', background: 'var(--accent-light)', textAlign: 'center' }}>
                <p style={{ fontWeight: 700, fontSize: '1.125rem', marginBottom: '0.5rem', fontFamily: 'var(--serif)' }}>Message reçu.</p>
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
                  <p style={{ fontSize: '0.75rem', color: 'var(--ink-muted)', maxWidth: '24rem' }}>
                    Données utilisées uniquement pour répondre à votre demande. Aucun partage.
                  </p>
                </div>
              </form>
            )}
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

      <Footer />
    </>
  );
}
