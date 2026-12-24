import Image from 'next/image';
import Link from 'next/link';
import Footer from '@/components/Footer';
import Navigation from '@/components/Navigation';
import Tableau from '@/components/Tableau';
import { TEDX } from '@/lib/evenement';

const PILIERS = [
  { scene: 'inspirer', mot: 'Inspirer', texte: 'Une idée part de la scène et touche toute la salle.' },
  { scene: 'connecter', mot: 'Connecter', texte: 'Elle passe de l’un à l’autre, entre élèves, chercheurs et professionnels.' },
  { scene: 'collaborer', mot: 'Collaborer', texte: 'Elle devient un projet, construit par des élèves d’écoles différentes.' },
] as const;

export default function AboutContent() {
  return (
    <>
      <Navigation />
      <main className="page">
        <header className="ouverture">
          <div>
            <h1>Le projet</h1>
            <p className="chapo">
              Une soirée TEDx préparée par des élèves des écoles du réseau des Mines et des Télécoms.
            </p>
            <p>
              Pour sa première édition, elle réunit étudiants, chercheurs, ingénieurs, artistes et entrepreneurs autour
              d&rsquo;idées qui méritent d&rsquo;être partagées.
            </p>
          </div>
          <figure className="arche">
            <Image
              src="/theatre/balcon-arche.jpg"
              alt="Le premier balcon du Théâtre de Paris, ses dorures et sa rampe de velours rouge."
              width={934}
              height={1194}
              quality={88}
              sizes="(max-width: 62rem) 70vw, 27rem"
              priority
            />
          </figure>
        </header>

        <section className="theme">
          <h2>What Connects Us</h2>
          <p>
            Notre thème explore les fils invisibles qui nous relient. Suivez le fil rouge : c&rsquo;est le chemin que nous
            voulons faire suivre aux idées.
          </p>
          <ol>
            {PILIERS.map(({ scene, mot, texte }) => (
              <li key={scene}>
                <Tableau scene={scene} />
                <h3>{mot}</h3>
                <p>{texte}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className="vis-a-vis vis-a-vis-remonte">
          <figure className="moulure">
            <Image
              src="/theatre/scene-rond.jpg"
              alt="La scène, les lettres TEDxIMT Paris et le rond rouge devant le micro."
              width={1160}
              height={680}
              quality={88}
              sizes="(max-width: 62rem) 92vw, 40rem"
            />
          </figure>
          <div>
            <h2>Une scène pour les idées</h2>
            <p>
              Pour celles et ceux qui pensent différemment et imaginent un avenir plus durable, plus solidaire et plus
              créatif.
            </p>
            <div className="actions">
              <Link href="/register" className="bouton">Réserver ma place</Link>
              <Link href="/contact" className="lien">Nous écrire</Link>
            </div>
          </div>
        </section>

        <section className="deux">
          <div>
            <h2>Qu&rsquo;est-ce que TEDx&nbsp;?</h2>
            <p>{TEDX}</p>
            <p>
              <a href="https://www.ted.com/tedx" target="_blank" rel="noopener noreferrer" className="lien">
                Le programme TEDx sur ted.com
              </a>
            </p>
          </div>
          <div>
            <h2>Et TED&nbsp;?</h2>
            <p>
              Une organisation à but non lucratif qui fait circuler les idées, le plus souvent en talks de moins de
              18&nbsp;minutes. TEDx est son programme d&rsquo;événements locaux&nbsp;: chaque équipe organise le sien, sous
              licence de TED.
            </p>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
