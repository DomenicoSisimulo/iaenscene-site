import type { Metadata } from 'next';
import { Archivo, Inter, Playfair_Display } from 'next/font/google';
import EmailForm from './EmailForm';
import Cadrage from '../Cadrage';
import Nav from '../Nav';
import Footer from '../Footer';
import './hackathon.css';

const archivo = Archivo({ subsets: ['latin'], display: 'swap', axes: ['wdth'], variable: '--font-archivo' });
const inter = Inter({ subsets: ['latin'], display: 'swap', weight: ['400', '500', '600', '700'], variable: '--font-inter' });
const playfair = Playfair_Display({ subsets: ['latin'], display: 'swap', weight: ['600', '700'], variable: '--font-playfair' });

export const metadata: Metadata = {
  title: "Hackathon IA · Journée de l'IA et de l'innovation · 1er mars 2027",
  description: "Six heures pour construire ton prototype IA, la grande scène du Théâtre de Paris pour le défendre devant un jury d'experts. Lundi 1er mars 2027, ouvert à tous.",
};

// Le titre est découpé lettre par lettre, comme sur une affiche punk : le Playfair du théâtre contre l'Archivo du hackathon.
// Chaque lettre : [caractère, papier, police, rotation en degrés, décalage vertical en % de la ligne]
type Lettre = [string, 'jaune' | 'rose' | 'noir' | 'blanc' | 'velours', 'large' | 'serree' | 'theatre', number, number];
const TITRE: Lettre[][] = [
  [['H', 'jaune', 'large', -4, 2], ['A', 'noir', 'theatre', 3, -3], ['C', 'rose', 'serree', -2, 3], ['K', 'blanc', 'theatre', 4, -1]],
  [['A', 'velours', 'large', -3, 3], ['T', 'jaune', 'theatre', 3, -3], ['H', 'blanc', 'serree', -4, 1], ['O', 'noir', 'large', 2, 3], ['N', 'rose', 'theatre', -3, -2]],
  [['I', 'blanc', 'theatre', -4, 1], ['A', 'jaune', 'large', 3, -1]],
];

const FAITS = [
  ['6 heures', 'pour construire ton prototype'],
  ['3 à 5', 'par équipe, ou viens seul et rejoins-en une'],
  ['17h00', 'le pitch, sur la grande scène'],
  ['Zéro', 'niveau IA exigé'],
];

export default function HackathonPage() {
  return (
    <div className={`hk ${archivo.variable} ${inter.variable} ${playfair.variable}`}>
      <Nav actif="hackathon" action={<a href="#inscription" className="btn btn-fill barre-action">Participer</a>} />

      <main>
        <section className="hk-hero">
          <Cadrage src="/salle-variante.jpg" taille={[1280, 720]} zone={[0, 20, 1280, 620]} alt="La grande scène du Théâtre de Paris, rideau rouge éclairé" />
          <div className="hk-faisceaux" aria-hidden="true"><i /><i /><i /><i /></div>
          <div className="wrap">
            <p className="hk-date">Lundi 1er mars 2027, Théâtre&nbsp;de&nbsp;Paris</p>
            <div className="hk-affiche">
              <h1>
                <span className="hk-lu">Hackathon IA</span>
                {TITRE.map((mot, i) => (
                  <span key={i} className={`hk-mot hk-mot-${i + 1}`} aria-hidden="true">
                    {mot.map(([lettre, papier, police, r, y], j) => (
                      <span key={j} className={`hk-lettre hk-${papier} hk-${police}`} style={{ transform: `translateY(${y}%) rotate(${r}deg)` }}>{lettre}</span>
                    ))}
                  </span>
                ))}
              </h1>
              <div className="hk-intro">
                <p>Six heures pour construire ton prototype. La&nbsp;grande scène du Théâtre de Paris pour le défendre.</p>
                <a href="#inscription" className="btn hk-btn">Je veux participer</a>
              </div>
            </div>
          </div>
        </section>

        <section className="hk-faits hk-dechire" aria-label="En bref">
          <dl className="wrap">
            {FAITS.map(([valeur, legende]) => (
              <div key={valeur}>
                <dt>{valeur}</dt>
                <dd>{legende}</dd>
              </div>
            ))}
          </dl>
        </section>

        {/* Le face-à-face : la scène, puis la salle vue de l'autre côté */}
        <section className="hk-duo">
          <div className="hk-face hk-face-scene">
            <Cadrage src="/salle-variante.jpg" taille={[1280, 720]} zone={[340, 150, 600, 540]} />
            <i className="hk-spot" aria-hidden="true" />
            <div>
              <h2><span className="hk-ruban">Tu pitches ici.</span></h2>
              <p>17h00, la finale. Les meilleures équipes présentent leur prototype sur la grande scène, devant toute la salle.</p>
            </div>
          </div>
          <div className="hk-face hk-face-jury">
            <Cadrage src="/salle.jpg" taille={[5760, 3840]} zone={[2900, 1900, 2400, 1940]} />
            <svg className="hk-feutre" viewBox="0 0 400 180" preserveAspectRatio="none" aria-hidden="true" focusable="false">
              <path d="M312 24C236 2 92 6 38 52c-46 40-14 92 74 108 98 18 232 2 262-54 26-50-58-92-170-92-62 0-122 10-160 34" />
            </svg>
            <div>
              <h2><span className="hk-ruban">Le jury est là.</span></h2>
              <p>Des experts IA des entreprises présentes. Ils regardent ta démo, puis ils délibèrent.</p>
            </div>
          </div>
        </section>

        {/* La journée se sépare en deux à 15h, puis tout le monde se retrouve pour la finale */}
        <section className="hk-journee hk-dechire">
          <div className="wrap">
            <h2>Ta journée</h2>
            <ol className="hk-plan">
              <li className="hk-temps hk-construis">
                <Cadrage src="/mezzanine.jpg" taille={[5760, 3840]} zone={[2350, 650, 2500, 3050]} />
                <p className="hk-heure">9h</p>
                <div>
                  <h3>Tu construis</h3>
                  <p>Un défi IA, ton équipe, six heures. Des experts techniques sont là si tu bloques. Rendu à 15h.</p>
                </div>
              </li>
              <li className="hk-temps hk-retenu">
                <p className="hk-heure">15h</p>
                <div>
                  <h3>Ton équipe est retenue ?</h3>
                  <p>Tu as deux heures pour préparer ton pitch.</p>
                </div>
              </li>
              <li className="hk-temps hk-public">
                <p className="hk-heure">15h</p>
                <div>
                  <h3>Pas cette fois ?</h3>
                  <p>Tu files à la table ronde sur l&rsquo;IA en entreprise, sur la grande scène.</p>
                </div>
              </li>
              <li className="hk-temps hk-finale">
                <Cadrage src="/salle.jpg" taille={[5760, 3840]} zone={[536, 1152, 2041, 2136]} />
                <p className="hk-heure">17h</p>
                <div>
                  <h3>La finale</h3>
                  <p>Les équipes retenues pitchent devant toute la salle. Délibération du jury, remise des prix, fin à 18h30.</p>
                </div>
              </li>
            </ol>
          </div>
        </section>

        <section className="hk-orange">
          <div className="hk-orange-titre">
            <h2>Orange repère ses futurs talents ici.</h2>
          </div>
          <div className="hk-orange-texte">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/orange.svg" alt="Orange" />
            <p>Pas de CV, pas d&rsquo;entretien formel : ton prototype et ta façon de travailler parlent pour toi.</p>
            <p>Si tu es repéré, Orange peut te recontacter pour son Graduate Program, un stage ou une alternance.</p>
          </div>
        </section>

        <section className="hk-ouvert hk-dechire">
          <div className="wrap">
            <h2>Ouvert à tous.</h2>
            <p>Tu es à Paris le 1er mars ? Tu peux t&rsquo;inscrire, quelle que soit ton école. Les élèves des écoles des Mines, des Télécoms et d&rsquo;IP Paris sont prioritaires.</p>
          </div>
        </section>

        <section id="inscription" className="hk-inscription hk-dechire">
          <div className="wrap">
            <h2>Les inscriptions ouvrent en janvier 2027.</h2>
            <div>
              <p>Laisse ton email : tu sauras en premier quand elles ouvrent, et quel sera le défi.</p>
              <EmailForm />
              <p className="hk-note">Aucun spam. Juste l&rsquo;ouverture des inscriptions et le défi IA.</p>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
