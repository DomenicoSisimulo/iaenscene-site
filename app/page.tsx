'use client';
import { useState } from 'react';
import { sendContactEmail } from './actions/contact';
import Image from 'next/image';
import Link from 'next/link';
import SchoolTicker from './SchoolTicker';
import Cadrage from './Cadrage';
import Decoupe, { type Lettre } from './Decoupe';
import { archivo } from './polices';
import Nav from './Nav';
import Footer from './Footer';

type Taille = [number, number];
type Zone = [number, number, number, number];

const SALLE = '/salle.jpg';
const TAILLE_SALLE: Taille = [5760, 3840];

// Avant-goût de la page Hackathon : le seul endroit de l'accueil où le style casse.
const HACKATHON: Lettre[] = [
  ['H', 'jaune', 'large', -5, 3], ['A', 'noir', 'theatre', 4, -3], ['C', 'rose', 'serree', -3, 3], ['K', 'blanc', 'theatre', 4, -2], ['A', 'velours', 'large', -3, 3],
  ['T', 'jaune', 'theatre', 3, -3], ['H', 'blanc', 'serree', -4, 2], ['O', 'noir', 'large', 3, 2], ['N', 'rose', 'theatre', -4, -2],
];

// Table ronde. À chaque intervenant confirmé : ajouter une ligne ici (photo carrée, au moins 480 px de côté).
// Le nom est toujours affiché avec la fonction, et renvoie vers le profil LinkedIn.
const INTERVENANTS = [
  { nom: 'Didier Gaultier', fonction: 'Head of Innovation & AI, Orange', photo: '/didier-gaultier.jpg', linkedin: 'https://www.linkedin.com/in/didiergaultier' },
];
// Fauteuil éteint, à côté des intervenants. Mettre '' quand tout le monde est annoncé.
const A_ANNONCER = 'Dirigeants et responsables IA, annoncés en janvier';

// Le programme : trois actes, et les Coulisses toute la journée. « place » dit au décideur ce qu'il y fait ; « lien » mène au détail plus bas.
const PROGRAMME: { heure: string; nom: string; titre: string; detail: string; place: string; lien: string; image: { src: string; taille: Taille; zone: Zone } }[] = [
  {
    heure: '9h00 à 15h00', nom: 'Acte I', titre: 'Le hackathon', detail: 'Des étudiants construisent un prototype d’IA en six heures.', place: 'Coach d’une équipe', lien: 'acte-1',
    image: { src: SALLE, taille: TAILLE_SALLE, zone: [60, 1690, 760, 720] },
  },
  {
    heure: '15h00 à 17h00', nom: 'Acte II', titre: 'La table ronde', detail: 'Deux heures de débat sur l’IA en entreprise.', place: 'Sur scène ou dans la salle', lien: 'acte-2',
    image: { src: SALLE, taille: TAILLE_SALLE, zone: [560, 1690, 700, 720] },
  },
  {
    heure: '17h00 à 18h30', nom: 'Acte III', titre: 'La finale du hackathon', detail: 'Les meilleures équipes présentent leur prototype à toute la salle.', place: 'Membre du jury', lien: 'acte-3',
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
    points: ['Vos rendez-vous dans les Coulisses', 'Votre place à la table ronde', 'Votre place à la finale', 'Un temps d’échange en fin de journée'],
    pied: 'Facture à votre nom',
    image: { src: SALLE, taille: TAILLE_SALLE, zone: [3900, 2987, 1280, 853], alt: 'Les fauteuils rouges de la Grande Salle' },
  },
  {
    nom: 'Le foyer',
    offre: 'Venir avec son équipe',
    points: ['Vos collaborateurs se relaient selon leur agenda', 'Vos rendez-vous ciblés avec les étudiants', 'Vos places à la table ronde et à la finale', 'Un tarif dégressif par personne'],
    pied: 'Facture au nom de votre entreprise',
    image: { src: '/foyer.jpg', taille: [1024, 683], zone: [52, 0, 847, 683], alt: 'Le Grand Foyer, ses lustres et ses tables' },
  },
  {
    nom: 'La scène',
    offre: "Venir et s'impliquer",
    points: ['Tout ce qui précède', 'Votre siège au jury du hackathon', 'Vos experts auprès des équipes', 'Votre prise de parole sur scène', 'Votre logo parmi les entreprises présentes'],
    pied: 'Places limitées, sur validation',
    vedette: true,
    image: { src: SALLE, taille: TAILLE_SALLE, zone: [536, 1152, 2041, 2136], alt: 'Le bord de scène, le rideau rouge et sa frange dorée' },
  },
];

// Le même repère dans chaque acte : ce qui se passe, ce que le décideur y fait, ce qu'il en retire.
function Reperes({ passe, role, gain }: { passe: string; role: string; gain: string }) {
  return (
    <dl className="reperes">
      <div><dt>Ce qui se passe</dt><dd>{passe}</dd></div>
      <div><dt>Votre rôle</dt><dd>{role}</dd></div>
      <div><dt>Vous y gagnez</dt><dd>{gain}</dd></div>
    </dl>
  );
}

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

      {/* EN-TÊTE : la salle, et un petit carton au centre avec l'essentiel */}
      <section className="salon">
        <Image src="/salle.jpg" alt="Grande Salle du Théâtre de Paris, fauteuils rouges et balcons dorés" fill sizes="100vw" style={{ objectFit: 'cover', objectPosition: 'center' }} unoptimized priority />
        <div className="wrap">
          <div className="carton">
            <h1>Journée de&nbsp;l&rsquo;IA<br />et de l&rsquo;innovation</h1>
            <p>Lundi 1<sup>er</sup>&nbsp;mars&nbsp;2027, Théâtre&nbsp;de&nbsp;Paris</p>
            <p className="carton-promesse">Rencontrez d&rsquo;autres décideurs, repérez de futurs ingénieurs, débattez de l&rsquo;IA sur&nbsp;scène.</p>
            <a href="#programme" className="btn btn-fill">Voir plus</a>
          </div>
        </div>
      </section>

      {/* TICKER */}
      <SchoolTicker />

      {/* PROGRAMME : la journée d'un coup d'œil, avant le détail */}
      <section id="programme" className="programme">
        <div className="wrap">
          <h2 className="titre">Votre journée en trois actes</h2>
          <ol className="frise">
            {PROGRAMME.map(({ heure, nom, titre, detail, place, lien, image }) => (
              <li key={nom} className={lien === 'acte-3' ? 'acte acte-jury' : 'acte'}>
                <Cadrage {...image} />
                <p className="acte-heure">{heure}</p>
                <h3>{nom}</h3>
                <p className="acte-titre">{titre}</p>
                <p className="acte-detail">{detail}</p>
                <p className="acte-place"><span>Votre place</span> {place}</p>
                <a href={`#${lien}`} className="acte-lien" aria-label={`Voir plus : ${titre}`}>Voir plus</a>
              </li>
            ))}
          </ol>
          <div className="fil">
            <div className="fil-photo">
              <Cadrage src="/foyer.jpg" taille={[1024, 683]} zone={[52, 60, 847, 420]} />
            </div>
            <div className="fil-nom">
              <p className="acte-heure">Toute la journée</p>
              <h3>Les Coulisses</h3>
            </div>
            <p className="acte-detail">Des rencontres au Grand Foyer et à la Mezzanine, en parallèle des trois actes.</p>
            <div>
              <p className="acte-place"><span>Votre place</span> En rendez-vous</p>
              <a href="#coulisses" className="acte-lien" aria-label="Voir plus : les Coulisses">Voir plus</a>
            </div>
          </div>
        </div>
      </section>

      {/* LES COULISSES : le réseau, et qui on y rencontre */}
      <section id="coulisses" className="coulisses">
        <div className="coulisses-scene">
          <Cadrage src="/photos/rencontres.jpg" taille={[2372, 1252]} zone={[0, 40, 2372, 1060]} alt="Des professionnels en tenue de soirée rient ensemble lors d’une réception" />
          <div className="coulisses-texte">
            <p className="moment">Toute la journée, les Coulisses</p>
            <h2>Vous élargissez votre&nbsp;réseau</h2>
            <p>Sous les lustres du Grand Foyer et à la Mezzanine, des rendez-vous ciblés avec les personnes que vous voulez rencontrer, selon votre agenda.</p>
          </div>
        </div>
        <div className="wrap distribution">
          <h3>Qui vous rencontrez</h3>
          <dl>
            <div>
              <dt>D&rsquo;autres décideurs</dt>
              <dd>Nous invitons des directions innovation, IA, data et numérique, de grands groupes, d&rsquo;ETI et de start-up.</dd>
              <dd className="gain">Pour ouvrir des portes</dd>
            </div>
            <div>
              <dt>Des experts de l&rsquo;IA</dt>
              <dd>
                {INTERVENANTS.map(({ nom, fonction, linkedin }) => (
                  <span key={nom}><a href={linkedin} target="_blank" rel="noopener noreferrer">{nom}</a>, {fonction}, </span>
                ))}
                et d&rsquo;autres dirigeants tech annoncés en janvier.
              </dd>
              <dd className="gain">Pour comparer vos projets</dd>
            </div>
            <div>
              <dt>De futurs ingénieurs</dt>
              <dd>
                En priorité des élèves des Mines, des Télécoms et d&rsquo;IP Paris, formés à l&rsquo;IA, à la data, à la cybersécurité et à l&rsquo;industrie. Parmi les employeurs des diplômés 2025 de Télécom Paris&nbsp;: Google, Microsoft, Mistral AI et Thales
                {' '}(<a href="https://www.telecom-paris.fr/wp-content-EvDsK19/uploads/2026/07/Emploi-Employment-2026.pdf" target="_blank" rel="noopener noreferrer">enquête 2026 de l&rsquo;école</a>).
              </dd>
              <dd className="gain">Pour recruter</dd>
            </div>
          </dl>
        </div>
      </section>

      {/* ACTE I : l'avant-goût du hackathon à gauche, la place du décideur à droite */}
      <section id="acte-1" className="detail">
        <div className="wrap detail-grille">
          <div className={`jour-hackathon ${archivo.variable}`}>
            <div className="jour-photo">
              <Cadrage src="/mezzanine.jpg" taille={[5760, 3840]} zone={[2350, 650, 2500, 3050]} alt="Le Grand Foyer du Théâtre de Paris vu de la mezzanine" />
            </div>
            <h3>
              <span className="lu">Le hackathon</span>
              <Decoupe lettres={HACKATHON} />
            </h3>
            <div className="jour-papier">
              <p>Étudiant à Paris&nbsp;? <Link href="/hackathon">Le hackathon est ouvert à tous.</Link></p>
            </div>
          </div>
          <div className="detail-texte">
            <p className="moment">Acte I, de 9h00 à 15h00</p>
            <h2>Vous coachez une équipe</h2>
            <Reperes
              passe="Des équipes de 3 à 5 étudiants reçoivent un défi IA. Elles ont six heures pour construire un prototype."
              role="Vous, ou l’un de vos experts, passez d’une équipe à l’autre. Vous débloquez une question technique, vous racontez comment ça se passe chez vous."
              gain="Vous repérez des talents en les voyant travailler, bien mieux que sur un CV."
            />
            <button onClick={() => goContact("Venir et s'impliquer")} className="btn btn-fill">Devenir coach</button>
          </div>
        </div>
      </section>

      {/* ACTE II : la table ronde */}
      <section id="acte-2" className="tr">
        <div className="wrap">
          <div className="detail-grille detail-inverse">
            <div className="tr-photo">
              <Cadrage src="/scene-table-ronde.jpg" taille={[8192, 5464]} zone={[1632, 2445, 3392, 2544]} alt="Quatre intervenants en table ronde sur la scène du Théâtre de Paris, lors du Tech.Rocks Summit 2024" />
              <span className="credit">Photo : Tech.Rocks Summit 2024</span>
            </div>
            <div className="detail-texte">
              <p className="moment">Acte II, de 15h00 à 17h00</p>
              <h2>Vous débattez sur&nbsp;scène</h2>
              <Reperes
                passe="Une table ronde sur la grande scène, « L’IA en entreprise : entre ambition et terrain »."
                role="Sur scène, si vous menez un projet d’IA. Dans la salle, si vous venez écouter."
                gain="Des retours d’expérience concrets et, sur scène, de la visibilité pour votre entreprise."
              />
              <button onClick={() => goContact("Venir et s'impliquer")} className="btn btn-clair">Demander un siège sur scène</button>
            </div>
          </div>
          <h3 className="plateau-titre">Sur scène, à vos côtés</h3>
          <ul className="plateau">
            {INTERVENANTS.map(({ nom, fonction, photo, linkedin }) => (
              <li key={nom} className="intervenant">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={photo} alt={`Portrait de ${nom}`} />
                <div>
                  <h4>{nom}</h4>
                  <p>{fonction}</p>
                  <a href={linkedin} target="_blank" rel="noopener noreferrer" aria-label={`Profil LinkedIn de ${nom}`}>Voir son profil LinkedIn</a>
                </div>
              </li>
            ))}
            {A_ANNONCER && (
              <li className="siege siege-eteint">
                <Cadrage src={SALLE} taille={TAILLE_SALLE} zone={[4270, 3050, 290, 560]} />
                <h4>Les autres intervenants</h4>
                <p>{A_ANNONCER}</p>
              </li>
            )}
            <li className="siege">
              <Cadrage src={SALLE} taille={TAILLE_SALLE} zone={[4610, 3110, 290, 560]} />
              <h4>Et pourquoi pas&nbsp;vous&nbsp;?</h4>
              <p>Si vous menez un projet d&rsquo;IA dans votre entreprise</p>
            </li>
          </ul>
        </div>
      </section>

      {/* ACTE III : la finale, puis la soirée */}
      <section id="acte-3" className="detail">
        <div className="wrap">
          <div className="detail-grille">
            <div className="finale-photo">
              <Cadrage src="/salle-variante.jpg" taille={[1280, 720]} zone={[230, 40, 820, 660]} alt="La grande scène du Théâtre de Paris, rideau rouge éclairé" />
            </div>
            <div className="detail-texte">
              <p className="moment">Acte III, de 17h00 à 18h30</p>
              <h2>Vous siégez au jury</h2>
              <Reperes
                passe="Les meilleures équipes du hackathon présentent leur prototype devant toute la salle."
                role="Vous regardez les démonstrations, vous délibérez, vous choisissez les gagnants."
                gain="Votre entreprise sur la grande scène, et votre logo parmi les entreprises présentes."
              />
              <button onClick={() => goContact("Venir et s'impliquer")} className="btn btn-fill">Rejoindre le jury</button>
            </div>
          </div>
          <p className="soir">
            <strong>Le soir, au même endroit</strong>
            <span>TEDxIMT Paris, événement indépendant, billetterie séparée.</span>
            <a href="https://tedximtparis.com">tedximtparis.com</a>
          </p>
        </div>
      </section>

      {/* OFFRES */}
      <section id="offres" className="packs">
        <div className="wrap">
          <div className="packs-grille">
            <div className="packs-tete">
              <h2 className="titre">Trois façons de venir</h2>
              <p>Vous réglez une participation, sur budget événement ou formation. Tarifs envoyés sous&nbsp;48&nbsp;h.</p>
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
