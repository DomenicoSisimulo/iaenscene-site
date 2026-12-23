import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="pied">
      <div className="wrap">
        <p>Organisé par <strong>l&rsquo;Union des élèves de l&rsquo;IMT</strong></p>
        <p>Théâtre de Paris, 15&nbsp;rue&nbsp;Blanche, 75009&nbsp;Paris</p>
        <p className="pied-liens">
          <Link href="/legal" className="link-hover">Mentions légales</Link>
          <Link href="/privacy" className="link-hover">Confidentialité</Link>
        </p>
      </div>
    </footer>
  );
}
