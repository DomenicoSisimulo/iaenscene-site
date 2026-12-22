import type { Metadata } from 'next';
import Link from 'next/link';
import Nav from '../Nav';
import Footer from '../Footer';

export const metadata: Metadata = {
  title: "Questions · Journée de l'IA et de l'innovation · 1er mars 2027",
  description: 'Adresse, horaires, organisateur, facturation, annulation, changement de participant et langue : les réponses pour la journée du 1er mars 2027 au Théâtre de Paris.',
};

const QUESTIONS = [
  ['Adresse', 'Théâtre de Paris, 15 rue Blanche, 75009 Paris. Métro Trinité (ligne 12) ou Saint-Lazare (lignes 3, 12 et 13). Le théâtre est accessible aux personnes à mobilité réduite.'],
  ['Horaires', 'De 9h00 à 18h30. La table ronde commence à 15h00, la finale du hackathon à 17h00.'],
  ['Organisateur', "L'Union des élèves de l'IMT, association étudiante indépendante (loi 1901), avec des élèves des écoles du réseau des Mines et des Télécoms."],
  ['Facturation', "Sur un budget événement ou formation. Libellé de la facture : Participation à la Journée de l'IA et de l'innovation, 1er mars 2027. TVA non applicable, article 293 B du CGI."],
  ['Annulation', "Remboursement intégral jusqu'à 15 jours avant l'événement, et dans tous les cas si l'événement est annulé par les organisateurs."],
  ['Changer de participant', "Possible jusqu'à 48h avant, sans frais."],
  ['Langue', 'Principalement français. La table ronde peut inclure des échanges en anglais.'],
  ['Le soir ?', 'TEDxIMT Paris, événement indépendant, billetterie séparée.'],
];

export default function QuestionsPage() {
  return (
    <>
      <Nav actif="questions" action={<Link href="/#contact" className="btn btn-fill barre-action">Recevoir l&rsquo;offre</Link>} />
      <main className="questions">
        <div className="wrap">
          <h1>Questions</h1>
          <dl>
            {QUESTIONS.map(([question, reponse]) => (
              <div key={question}>
                <dt>{question}</dt>
                <dd>{reponse}</dd>
              </div>
            ))}
          </dl>
          <p className="questions-autre">
            Une autre question ? <a href="mailto:contact@union-eleves-imt.org">contact@union-eleves-imt.org</a>
          </p>
        </div>
      </main>
      <Footer />
    </>
  );
}
