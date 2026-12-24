import tailles from './tailles-images.json';

/* Pour next/image : la version déjà prête la plus proche de la largeur demandée (voir scripts/images.mjs). */
export default function chargeur({ src, width }: { src: string; width: number }) {
  const largeurs = (tailles as Record<string, number[]>)[src];
  if (!largeurs) return src;
  const l = largeurs.find((t) => t >= width) ?? largeurs[largeurs.length - 1];
  return `/img/${src.split('/').pop()!.replace(/\.\w+$/, '')}-${l}.webp`;
}
