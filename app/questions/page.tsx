import type { Metadata } from 'next';
import Link from 'next/link';
import Nav from '../Nav';
import Footer from '../Footer';

export const metadata: Metadata = {
  title: "Questions · Journée de l'IA et de l'innovation · 1er mars 2027",
  description: 'Facturation, annulation, changement de participant, langue et accès : les réponses pour la journée du 1er mars 2027 au Théâtre de Paris.',
};

const QUESTIONS = [
  ['Facturation', "Sur un budget événement ou formation. Libellé de la facture : Participation à la Journée de l'IA et de l'innovation, 1er mars 2027. TVA non applicable, article 293 B du CGI."],
  ['Annulation', "Remboursement intégral jusqu'à 15 jours avant l'événement, et dans tous les cas si l'événement est annulé par les organisateurs."],
  ['Changer de participant', "Possible jusqu'à 48h avant, sans frais."],
  ['Langue', 'Principalement français. La table ronde peut inclure des échanges en anglais.'],
  ['Accès', '15 rue Blanche, 75009 Paris. Métro Trinité (ligne 12) ou Saint-Lazare.'],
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
