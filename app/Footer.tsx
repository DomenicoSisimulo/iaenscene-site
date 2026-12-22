import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="pied">
      <div className="wrap">
        <div>
          <p className="pied-titre">Journée de l&rsquo;IA et de l&rsquo;innovation</p>
          <p>Théâtre de Paris, 15&nbsp;rue&nbsp;Blanche, 75009&nbsp;Paris</p>
        </div>
        <div>
          <p>Organisée par</p>
          <p className="pied-titre">L&rsquo;Union des élèves de l&rsquo;IMT</p>
        </div>
        <div className="pied-liens">
          <Link href="/legal" className="link-hover">Mentions légales</Link>
          <Link href="/privacy" className="link-hover">Confidentialité</Link>
        </div>
      </div>
    </footer>
  );
}
