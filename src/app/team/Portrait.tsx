'use client';

import { useEffect, useRef, useState } from 'react';

/* La photo si elle répond, sinon l'initiale sur le velours. */
export default function Portrait({ photo, nom }: { photo: string; nom: string }) {
  const [absente, setAbsente] = useState(!photo);
  const ref = useRef<HTMLImageElement>(null);

  // L'image a pu échouer avant que la page soit interactive.
  useEffect(() => {
    const img = ref.current;
    if (img?.complete && img.naturalWidth === 0) setAbsente(true);
  }, []);

  return (
    <div className="portrait">
      {absente ? (
        <span aria-hidden>{nom.charAt(0)}</span>
      ) : (
        // eslint-disable-next-line @next/next/no-img-element -- hébergeur libre, choisi dans l'admin
        <img ref={ref} src={photo} alt={nom} loading="lazy" onError={() => setAbsente(true)} />
      )}
    </div>
  );
}
