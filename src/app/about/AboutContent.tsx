import Image from 'next/image';
import Link from 'next/link';
import Footer from '@/components/Footer';
import Navigation from '@/components/Navigation';

export default function AboutContent() {
  return (
    <>
      <Navigation />
      <main className="page">
        <header className="entete">
          <h1>Le projet</h1>
          <p>
            TEDxIMT Paris est un événement TEDx organisé de manière indépendante par des élèves issus des écoles du réseau
            des Mines et des Télécoms. Pour sa première édition, il réunit étudiants, chercheurs, ingénieurs, artistes et
            entrepreneurs autour d&rsquo;idées qui méritent d&rsquo;être partagées.
          </p>
        </header>

        <Image
          src="/theatre/balcons.jpg"
          alt="Les balcons du Théâtre de Paris, leurs dorures et leurs appliques allumées."
          width={2790}
          height={960}
          quality={88}
          sizes="100vw"
          className="bandeau"
          priority
        />

        <div className="colonne">
          <h2>What Connects Us</h2>
          <p>
            Notre thème 2027 explore les fils invisibles qui nous relient&nbsp;: entre individus, disciplines, cultures et
            générations. À une époque de connectivité sans précédent, nous sommes paradoxalement plus isolés que jamais.
          </p>

          <h2>Une scène pour les idées</h2>
          <p>
            Nous voulons que les idées circulent d&rsquo;une école à l&rsquo;autre, et bien au-delà. Avec ce TEDx, nous
            souhaitons offrir une scène à celles et ceux qui pensent différemment et imaginent un avenir plus durable, plus
            solidaire et plus créatif.
          </p>
          <dl className="intentions">
            <div>
              <dt>Inspirer</dt>
              <dd>Partager des idées audacieuses qui suscitent la curiosité, la réflexion et l&rsquo;envie d&rsquo;agir.</dd>
            </div>
            <div>
              <dt>Connecter</dt>
              <dd>Tisser des liens entre élèves, chercheurs et professionnels, d&rsquo;une école à l&rsquo;autre.</dd>
            </div>
            <div>
              <dt>Collaborer</dt>
              <dd>Encourager les projets communs entre les élèves des différentes écoles.</dd>
            </div>
          </dl>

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

          <div className="actions">
            <Link href="/register" className="bouton">Réserver ma place</Link>
            <Link href="/contact" className="lien">Nous écrire</Link>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
