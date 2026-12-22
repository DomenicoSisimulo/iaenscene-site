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
  description: "Six heures pour construire ton prototype IA, la grande scène du Théâtre de Paris pour le défendre devant un jury d'experts. Lundi 1er mars 2027, ouvert à tous.",
};

const FAITS = [
  ['6 heures', 'pour construire ton prototype'],
  ['3 à 5', 'par équipe, ou viens seul et rejoins-en une'],
  ['17h00', 'le pitch, sur la grande scène'],
  ['Zéro', 'niveau IA exigé'],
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
              <p>Six heures pour construire ton prototype. La&nbsp;grande scène du Théâtre de Paris pour le défendre.</p>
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
              <p>Des experts IA des entreprises présentes. Ils regardent ta démo, puis ils délibèrent.</p>
            </div>
          </div>
        </section>

        {/* La journée se sépare en deux à 15h, puis tout le monde se retrouve pour la finale */}
        <section className="hk-journee">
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

        <section className="hk-ouvert">
          <div className="wrap">
            <h2>Ouvert à tous.</h2>
            <p>Tu es à Paris le 1er mars ? Tu peux t&rsquo;inscrire, quelle que soit ton école. Les élèves des écoles des Mines, des Télécoms et d&rsquo;IP Paris sont prioritaires.</p>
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
