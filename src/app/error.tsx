'use client';

import { useEffect } from 'react';
import Link from 'next/link';

export default function Error({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main className="fond-velours fond-velours-plein">
      <h1>La page n&rsquo;a pas pu s&rsquo;afficher</h1>
      <p>Réessayez dans un instant.</p>
      <div className="actions">
        <button type="button" onClick={reset} className="bouton bouton-ivoire">Réessayer</button>
        <Link href="/" className="lien">Revenir à l&rsquo;accueil</Link>
      </div>
    </main>
  );
}
