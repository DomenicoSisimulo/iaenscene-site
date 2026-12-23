import Image from 'next/image';
import Link from 'next/link';
import Footer from '@/components/Footer';
import Navigation from '@/components/Navigation';

const INTENTIONS = [
  { mot: 'Inspirer', texte: 'Partager des idées audacieuses qui suscitent la curiosité, la réflexion et l’envie d’agir.' },
  { mot: 'Connecter', texte: 'Tisser des liens entre élèves, chercheurs et professionnels, d’une école à l’autre.' },
  { mot: 'Collaborer', texte: 'Encourager les projets communs entre les élèves des différentes écoles.' },
];

export default function AboutContent() {
  return (
    <>
      <Navigation />
      <main className="page">
        <header className="ouverture">
          <div>
            <h1>Le projet</h1>
            <p className="chapo">
              TEDxIMT Paris est un événement TEDx organisé de manière indépendante par des élèves issus des écoles du réseau
              des Mines et des Télécoms.
            </p>
            <p>
              Pour sa première édition, il réunit étudiants, chercheurs, ingénieurs, artistes et entrepreneurs autour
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
              Nous voulons que les idées circulent d&rsquo;une école à l&rsquo;autre, et bien au-delà. Avec ce TEDx, nous
              souhaitons offrir une scène à celles et ceux qui pensent différemment et imaginent un avenir plus durable, plus
              solidaire et plus créatif.
            </p>
          </div>
        </section>

        <dl className="suspendus">
          {INTENTIONS.map(({ mot, texte }) => (
            <div key={mot}>
              <dt>{mot}</dt>
              <dd>{texte}</dd>
            </div>
          ))}
        </dl>

        <section className="deux">
          <div>
            <h2>What Connects Us</h2>
            <p>
              Notre thème 2027 explore les fils invisibles qui nous relient&nbsp;: entre individus, disciplines, cultures et
              générations. À une époque de connectivité sans précédent, nous sommes paradoxalement plus isolés que jamais.
            </p>
          </div>
          <div>
            <h2>De TED à TEDx</h2>
            <p>
              TED est né en Californie en 1984 avec un objectif simple&nbsp;: diffuser des idées puissantes. En 2009, TED a
              lancé le programme TEDx pour permettre à des communautés locales d&rsquo;organiser des événements indépendants,
              fidèles à son esprit. Des milliers d&rsquo;événements TEDx se tiennent chaque année dans plus de 100 pays.
            </p>
            <p>
              TEDxIMT Paris est organisé sous une licence accordée par TED, qui en fixe le format, les valeurs et les règles.
              L&rsquo;événement est porté par l&rsquo;Union des élèves de l&rsquo;IMT, association étudiante loi 1901.
            </p>
            <p>
              <a href="https://www.ted.com/tedx" target="_blank" rel="noopener noreferrer" className="lien">
                Le programme TEDx sur ted.com
              </a>
            </p>
          </div>
        </section>

        <div className="actions actions-fin">
          <Link href="/register" className="bouton">Réserver ma place</Link>
          <Link href="/contact" className="lien">Nous écrire</Link>
        </div>
      </main>
      <Footer />
    </>
  );
}
