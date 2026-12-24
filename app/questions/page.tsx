import type { Metadata } from 'next';
import Link from 'next/link';
import { archivo } from '../polices';
import Cadrage from '../Cadrage';
import Decoupe, { type Lettre } from '../Decoupe';
import Nav from '../Nav';
import Footer from '../Footer';
import './questions.css';

export const metadata: Metadata = {
  title: "Questions · Journée de l'IA et de l'innovation · 1er mars 2027",
  description: 'Adresse, horaires, inscription au hackathon, facturation et annulation : les réponses pour la journée du 1er mars 2027 au Théâtre de Paris.',
};

// Au théâtre, vu de la salle, le côté jardin est à gauche et le côté cour à droite.
// Le titre fait le même trajet : lettres punk à gauche, de plus en plus sages vers la droite.
const TITRE: Lettre[] = [
  ['Q', 'jaune', 'large', -7, 4], ['u', 'rose', 'serree', 5, -5], ['e', 'noir', 'large', -4, 4], ['s', 'jaune', 'theatre', 3, -3],
  ['t', 'velours', 'theatre', -2, 2], ['i', 'blanc', 'theatre', 1.5, -1], ['o', 'nuit', 'theatre', -0.5, 0], ['n', 'blanc', 'theatre', 0, 0], ['s', 'nuit', 'theatre', 0, 0],
];

const POUR_TOUS = [
  ['Où ?', 'Théâtre de Paris, 15 rue Blanche, 75009. Métro Trinité (12) ou Saint-Lazare (3, 12, 13). Accessible aux personnes à mobilité réduite.'],
  ['Quand ?', 'Lundi 1er mars 2027, de 9h à 18h30. Table ronde à 15h, finale du hackathon à 17h.'],
  ['Quelle langue ?', 'En français. La table ronde peut inclure des échanges en anglais.'],
  ['Et le soir ?', 'TEDxIMT Paris, événement indépendant, billetterie séparée.'],
];

const JARDIN = [
  ['Je peux venir ?', 'Oui, quelle que soit ton école. Les élèves des écoles des Mines, des Télécoms et d’IP Paris sont prioritaires.'],
  ['Et si je suis nul en IA ?', 'Aucun niveau exigé. Des experts techniques sont là si tu bloques.'],
  ['Et si je viens seul ?', 'Tu rejoins une équipe. Elles comptent 3 à 5 personnes.'],
  ['On s’inscrit quand ?', 'En janvier 2027. Laisse ton email pour le savoir en premier.'],
];

const COUR = [
  ['Comment est-ce facturé ?', 'Sur un budget événement ou formation. Libellé : Participation à la Journée de l’IA et de l’innovation, 1er mars 2027. TVA non applicable, article 293 B du CGI.'],
  ['Peut-on annuler ?', 'Remboursement intégral jusqu’à 15 jours avant, et dans tous les cas si les organisateurs annulent.'],
  ['Peut-on changer de participant ?', 'Oui, jusqu’à 48 h avant, sans frais.'],
  ['Qui organise ?', 'L’Union des élèves de l’IMT, association étudiante indépendante (loi 1901).'],
];

function Reponses({ liste }: { liste: string[][] }) {
  return (
    <dl>
      {liste.map(([question, reponse]) => (
        <div key={question}>
          <dt>{question}</dt>
          <dd>{reponse}</dd>
        </div>
      ))}
    </dl>
  );
}

export default function QuestionsPage() {
  return (
    <div className={`qs ${archivo.variable}`}>
      <Nav actif="questions" action={<Link href="/#contact" className="btn btn-fill barre-action">Recevoir l&rsquo;offre</Link>} />
      <main>
        <section className="qs-scene">
          <Cadrage src="/salle-variante.jpg" taille={[1280, 720]} zone={[0, 0, 1280, 620]} />
          <div className="wrap">
            <h1>
              <span className="lu">Questions</span>
              <Decoupe lettres={TITRE} />
            </h1>
          </div>
        </section>

        <section className="qs-tous">
          <div className="wrap"><Reponses liste={POUR_TOUS} /></div>
        </section>

        <div className="qs-plateau">
          <section className="qs-jardin">
            <h2>Côté jardin</h2>
            <p className="qs-qui">Tu viens au hackathon.</p>
            <Reponses liste={JARDIN} />
            <Link href="/hackathon#inscription" className="btn">Laisser mon email</Link>
          </section>
          <section className="qs-cour">
            <h2>Côté cour</h2>
            <p className="qs-qui">Vous venez avec votre entreprise.</p>
            <Reponses liste={COUR} />
            <Link href="/#contact" className="btn btn-clair">Recevoir l&rsquo;offre</Link>
          </section>
        </div>

        <p className="qs-autre">
          Une autre question ? <a href="mailto:contact@union-eleves-imt.org">contact@union-eleves-imt.org</a>
        </p>
      </main>
      <Footer />
    </div>
  );
}
