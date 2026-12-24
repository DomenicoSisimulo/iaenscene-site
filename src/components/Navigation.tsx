'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const liens = [
  { href: '/', nom: 'Accueil' },
  { href: '/about', nom: 'À propos' },
  { href: '/speakers', nom: 'Conférenciers' },
  { href: '/programme', nom: 'Programme' },
  { href: '/team', nom: 'Équipe' },
  { href: '/faq', nom: 'FAQ' },
  { href: '/contact', nom: 'Contact' },
];

export default function Navigation() {
  const [ouvert, setOuvert] = useState(false);
  const chemin = usePathname();

  useEffect(() => {
    if (!ouvert) return;
    document.body.style.overflow = 'hidden';
    const echap = (e: KeyboardEvent) => e.key === 'Escape' && setOuvert(false);
    window.addEventListener('keydown', echap);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', echap);
    };
  }, [ouvert]);

  const actif = (href: string) => (chemin === href ? 'page' : undefined);

  return (
    <>
      <header className="barre">
        <Link href="/" className="barre-logo" aria-label="TEDxIMT Paris, accueil" onClick={() => setOuvert(false)}>
          <Image src="/logo-tedximtparis.png" alt="" width={604} height={256} sizes="100px" priority />
        </Link>
        <nav className="barre-liens" aria-label="Menu principal">
          {liens.map(({ href, nom }) => (
            <Link key={href} href={href} aria-current={actif(href)}>
              {nom}
            </Link>
          ))}
        </nav>
        <Link href="/register" className="bouton bouton-petit" onClick={() => setOuvert(false)}>
          Réserver
        </Link>
        <button
          type="button"
          className="barre-menu"
          aria-expanded={ouvert}
          aria-controls="menu-telephone"
          onClick={() => setOuvert((o) => !o)}
        >
          {ouvert ? 'Fermer' : 'Menu'}
        </button>
      </header>

      {/* Sur téléphone, le menu s'ouvre comme un rideau qui se ferme sur la page. */}
      <nav id="menu-telephone" className="menu-rideau" data-ouvert={ouvert} aria-label="Menu" inert={!ouvert}>
        {liens.map(({ href, nom }) => (
          <Link key={href} href={href} aria-current={actif(href)} onClick={() => setOuvert(false)}>
            {nom}
          </Link>
        ))}
      </nav>

      {/* Les deux pans du rideau, ouverts, de part et d'autre de la page. */}
      <div className="pan pan-g" aria-hidden />
      <div className="pan pan-d" aria-hidden />
    </>
  );
}
