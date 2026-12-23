'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { EVENEMENT } from '@/lib/evenement';

const liens = [
  { nom: 'Accueil', href: '/' },
  { nom: 'À propos', href: '/about' },
  { nom: 'Conférenciers', href: '/speakers' },
  { nom: 'Programme', href: '/programme' },
  { nom: 'Équipe', href: '/team' },
  { nom: 'FAQ', href: '/faq' },
  { nom: 'Contact', href: '/contact' },
  { nom: 'Mentions légales', href: '/legal' },
  { nom: 'Confidentialité', href: '/privacy' },
];

const reseaux = [
  { cle: 'social_instagram', nom: 'Instagram' },
  { cle: 'social_linkedin', nom: 'LinkedIn' },
  { cle: 'social_twitter', nom: 'X' },
  { cle: 'social_youtube', nom: 'YouTube' },
];

export default function Footer() {
  const [reglages, setReglages] = useState<Record<string, string>>({});

  useEffect(() => {
    const cle = 'tedx_footer_social';
    const enCache = sessionStorage.getItem(cle);
    if (enCache) { setReglages(JSON.parse(enCache)); return; }
    import('@/lib/supabase/client').then(({ createClient }) => {
      const supabase = createClient();
      supabase
        .from('site_settings')
        .select('key, value')
        .in('key', [...reseaux.map((r) => r.cle), 'contact_email'])
        .then(({ data }) => {
          if (!data) return;
          const map = Object.fromEntries(data.map((s) => [s.key, s.value ?? '']));
          setReglages(map);
          sessionStorage.setItem(cle, JSON.stringify(map));
        });
    }).catch(() => { /* sans base de données, le pied de page reste complet sans les réseaux */ });
  }, []);

  const email = reglages['contact_email'] || EVENEMENT.email;

  return (
    <footer className="pied">
      <Image src="/logo-tedximtparis.png" alt="TEDxIMT Paris" width={604} height={256} sizes="130px" className="pied-logo" />
      <p className="pied-phrase">
        Un événement TEDx organisé de manière indépendante par des élèves des écoles du réseau des Mines et des Télécoms.
      </p>
      <p className="pied-contact">
        <a href={`mailto:${email}`}>{email}</a>
        {reseaux.filter((r) => reglages[r.cle]).map((r) => (
          <a key={r.cle} href={reglages[r.cle]} target="_blank" rel="noopener noreferrer">{r.nom}</a>
        ))}
      </p>
      <nav className="pied-liens" aria-label="Liens du pied de page">
        {liens.map(({ nom, href }) => (
          <Link key={href} href={href}>{nom}</Link>
        ))}
      </nav>
      <p className="pied-licence">
        This independent TEDx event is operated under license from TED. Cet événement TEDx indépendant est organisé sous licence de TED.
      </p>
    </footer>
  );
}
