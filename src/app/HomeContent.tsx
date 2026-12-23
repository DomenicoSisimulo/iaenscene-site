import Image from 'next/image';
import Link from 'next/link';
import DateFr from '@/components/DateFr';
import LeverDeRideau from '@/components/LeverDeRideau';
import Loges from '@/components/Loges';
import Navigation from '@/components/Navigation';
import Newsletter from '@/components/Newsletter';
import { EVENEMENT } from '@/lib/evenement';
import type { Speaker } from '@/types/database';

type Props = {
  settings: Record<string, string>;
  speakers: Speaker[];
};

export default function HomeContent({ settings, speakers }: Props) {
  const date = settings['event_date_display'] || EVENEMENT.date;
  const lieu = settings['event_venue'] || EVENEMENT.lieu;

  return (
    <>
      <Navigation />
      <main>
        <LeverDeRideau date={date} lieu={lieu} />

        <section className="bloc theme">
          <h2>Quels fils invisibles nous unissent, à travers les cultures, les disciplines et les générations&nbsp;?</h2>
          <p>
            Nous sommes plus connectés que jamais, et pourtant plus isolés. TEDxIMT Paris réunit penseurs, ingénieurs,
            artistes et entrepreneurs autour de ce qui nous relie, et parfois nous divise.
          </p>
        </section>

        <section className="bloc conferenciers">
          <h2>Conférenciers</h2>
          {speakers.length === 0 && <p>Huit talks, dont un en duo. Les noms seront annoncés en janvier 2027.</p>}
          <Loges speakers={speakers} />
          {speakers.length > 0 && <Link href="/speakers" className="lien">Tous les conférenciers</Link>}
        </section>

        <section className="soiree">
          <Image
            src="/theatre/scene-cote.jpg"
            alt="La scène vue depuis le premier balcon du Théâtre de Paris."
            width={2496}
            height={1664}
            quality={88}
            sizes="100vw"
          />
          <div className="bloc">
            <h2>Une soirée au théâtre</h2>
            <p>
              Le <DateFr>{date}</DateFr>, {EVENEMENT.horaires}, dans la grande salle du Théâtre de Paris. Des talks sur scène,
              un entracte et un temps d&rsquo;échange à la fin.
            </p>
            <div className="actions">
              <Link href="/register" className="bouton">Réserver ma place</Link>
              <Link href="/programme" className="lien">Voir le programme</Link>
            </div>
          </div>
        </section>

        <section className="bloc tedx">
          <h2>Qu&rsquo;est-ce que TEDx&nbsp;?</h2>
          <p>
            Dans l&rsquo;esprit des idées qui méritent d&rsquo;être partagées, TEDxIMT Paris est un événement TEDx organisé de
            manière indépendante. Lors de cet événement, des intervenants partageront des idées qui vous inspireront, vous
            feront réfléchir et vous connecteront à une communauté d&rsquo;esprits curieux.
          </p>
          <p>
            <a href="https://www.ted.com/tedx" target="_blank" rel="noopener noreferrer" className="lien">
              Le programme TEDx sur ted.com
            </a>
          </p>
        </section>

        <Newsletter />
      </main>
    </>
  );
}
