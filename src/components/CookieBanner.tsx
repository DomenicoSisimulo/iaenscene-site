'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useT } from '@/contexts/LanguageContext';

export default function CookieBanner() {
  const [visible, setVisible] = useState(false);
  const t = useT();

  useEffect(() => {
    if (!localStorage.getItem('cookie_consent')) setVisible(true);
  }, []);

  const accept = () => {
    localStorage.setItem('cookie_consent', 'accepted');
    setVisible(false);
  };

  const refuse = () => {
    localStorage.setItem('cookie_consent', 'refused');
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div
      className="fixed bottom-0 left-0 right-0 z-[500]"
      style={{ background: '#111', borderTop: '1px solid rgba(255,255,255,0.1)', padding: '1rem 1.5rem' }}
    >
      <div style={{ maxWidth: '1100px', margin: '0 auto', display: 'flex', flexWrap: 'wrap', gap: '1rem', alignItems: 'center', justifyContent: 'space-between' }}>
        <p style={{ fontSize: '0.8125rem', color: 'rgba(255,255,255,0.65)', lineHeight: 1.5, maxWidth: '640px', margin: 0 }}>
          {t(
            'Ce site utilise des cookies essentiels au fonctionnement du formulaire de contact et de la newsletter. Aucun cookie publicitaire.',
            'This site uses cookies essential for the contact form and newsletter. No advertising cookies.'
          )}
          {' '}<Link href="/privacy" style={{ color: '#eb0028', textDecoration: 'underline' }}>{t('Politique de confidentialité', 'Privacy policy')}</Link>
        </p>
        <div style={{ display: 'flex', gap: '0.75rem', flexShrink: 0 }}>
          <button
            onClick={refuse}
            style={{ fontSize: '0.75rem', fontWeight: 600, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.4)', background: 'none', border: '1px solid rgba(255,255,255,0.15)', padding: '0.5rem 1rem', cursor: 'pointer' }}
          >
            {t('Refuser', 'Refuse')}
          </button>
          <button
            onClick={accept}
            style={{ fontSize: '0.75rem', fontWeight: 600, letterSpacing: '0.08em', textTransform: 'uppercase', color: '#fff', background: '#eb0028', border: 'none', padding: '0.5rem 1rem', cursor: 'pointer' }}
          >
            {t('Accepter', 'Accept')}
          </button>
        </div>
      </div>
    </div>
  );
}
