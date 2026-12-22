import type { Metadata } from 'next';
import { Archivo } from 'next/font/google';
import EmailForm from './EmailForm';
import Cadrage from '../Cadrage';
import Nav from '../Nav';
import Footer from '../Footer';
import './hackathon.css';

const archivo = Archivo({ subsets: ['latin'], display: 'swap', axes: ['wdth'], variable: '--font-archivo' });

export const metadata: Metadata = {
  title: "Hackathon IA · Journée de l'IA et de l'innovation · 1er mars 2027",
  description: "Une matinée pour construire ton prototype IA, la grande scène du Théâtre de Paris pour le défendre devant un jury d'experts. Lundi 1er mars 2027.",
};

const FAITS = [
  ['3h30', 'pour construire ton prototype'],
  ['3 à 5', 'par équipe, ou viens seul et rejoins-en une'],
  ['Bac+3 à +5', 'école d’ingénieurs ou master'],
  ['Zéro', 'niveau IA exigé'],
];

const JOURNEE = [
  { heure: '9h30 à 13h00', nom: 'Tu construis', texte: 'Un défi IA, ton équipe, 3h30. Des experts techniques sont là si tu bloques.' },
  { heure: '14h00 à 15h00', nom: 'Tu prépares ton pitch', texte: 'Équipe finaliste ? Les experts d’Orange et des autres entreprises te challengent : structure, impact, clarté.' },
  { heure: '17h00 à 18h30', nom: 'Tu montes sur scène', texte: 'Démonstrations devant la salle, délibération du jury, remise des prix.' },
];

export default function HackathonPage() {
  return (
    <div className={`hk ${archivo.variable}`}>
      <Nav actif="hackathon" action={<a href="#inscription" className="btn btn-fill barre-action">Participer</a>} />

      <main>
        <section className="hk-hero">
          <Cadrage src="/salle-variante.jpg" taille={[1280, 720]} zone={[0, 20, 1280, 620]} alt="La grande scène du Théâtre de Paris, rideau rouge éclairé" />
          <div className="hk-faisceaux" aria-hidden="true"><i /><i /><i /><i /></div>
          <div className="wrap">
            <p className="hk-date">Lundi 1er mars 2027, Théâtre&nbsp;de&nbsp;Paris</p>
            <h1>Hackathon IA</h1>
            <div className="hk-intro">
              <p>Une matinée pour construire ton prototype. La&nbsp;grande scène du Théâtre de Paris pour le défendre.</p>
              <a href="#inscription" className="btn btn-clair">Je veux participer</a>
            </div>
          </div>
        </section>

        <section className="hk-faits" aria-label="En bref">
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
              <h2>Tu pitches ici.</h2>
              <p>17h00, la finale. Les meilleures équipes présentent leur prototype sur la grande scène, devant toute la salle.</p>
            </div>
          </div>
          <div className="hk-face hk-face-jury">
            <Cadrage src="/salle.jpg" taille={[5760, 3840]} zone={[2900, 1900, 2400, 1940]} />
            <div>
              <h2>Le jury est là.</h2>
              <p>Des experts IA des entreprises présentes. Ils regardent ta démo et délibèrent. La remise des prix suit.</p>
            </div>
          </div>
        </section>

        <section className="hk-journee">
          <div className="wrap">
            <div className="hk-photo">
              <Cadrage src="/mezzanine.jpg" taille={[5760, 3840]} zone={[2350, 650, 2500, 3050]} alt="Le Grand Foyer du Théâtre de Paris et ses lustres, vus de la mezzanine" />
            </div>
            <div>
              <h2>Ta journée</h2>
              <ol>
                {JOURNEE.map(({ heure, nom, texte }) => (
                  <li key={nom}>
                    <p className="hk-heure">{heure}</p>
                    <h3>{nom}</h3>
                    <p>{texte}</p>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>

        <section className="hk-orange">
          <div className="wrap">
            <h2>Orange repère ses futurs talents ici.</h2>
            <div>
              <p>Pas de CV, pas d&rsquo;entretien formel : ton prototype et ta façon de travailler parlent pour toi.</p>
              <p>Si tu es repéré, Orange peut te recontacter pour son Graduate Program, un stage ou une alternance.</p>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/orange.svg" alt="Orange" />
            </div>
          </div>
        </section>

        <section className="hk-ecoles">
          <div className="wrap">
            <h2>Ouvert aux élèves de</h2>
            <p>IMT Atlantique, Télécom Paris, Télécom SudParis, <span>Mines Saint-Étienne</span>, IMT Mines Alès, IMT Mines Albi, IMT Nord Europe et des écoles d&rsquo;IP Paris.</p>
          </div>
        </section>

        <section id="inscription" className="hk-inscription">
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
