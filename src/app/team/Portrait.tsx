'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';

/* Le X rouge de TEDx, et devant lui le portrait détouré. Sans photo, le X reste seul. */
export default function Portrait({ detoure, photo, nom }: { detoure: string | null; photo: string; nom: string }) {
  const [absente, setAbsente] = useState(!photo);
  const ref = useRef<HTMLImageElement>(null);

  // La photo a pu échouer avant que la page soit interactive.
  useEffect(() => {
    const img = ref.current;
    if (img?.complete && img.naturalWidth === 0) setAbsente(true);
  }, []);

  return (
    <div className="portrait">
      {detoure ? (
        <Image src={detoure} alt={nom} width={640} height={640} sizes="(max-width: 48rem) 33vw, 13rem" quality={88} />
      ) : !absente ? (
        // eslint-disable-next-line @next/next/no-img-element -- hébergeur libre, choisi dans l'admin
        <img ref={ref} src={photo} alt={nom} className="portrait-plein" loading="lazy" onError={() => setAbsente(true)} />
      ) : null}
    </div>
  );
}
