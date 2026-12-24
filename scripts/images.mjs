/*
 * Prépare les photos du site en plusieurs largeurs, une fois pour toutes : `npm run images` après avoir ajouté une photo.
 * Le site ne passe plus par l'optimiseur de Next : quand un visiteur quittait la page pendant qu'une photo se préparait,
 * cette photo restait bloquée pour tout le monde jusqu'au redémarrage du serveur.
 */
import { mkdirSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import sharp from 'sharp';

const PHOTOS = [
  ...['scene-face.jpg', 'scene-cote.jpg', 'scene-rond.jpg', 'balcon-arche.jpg', 'fauteuils.jpg', 'salle-nuit.jpg', 'salle-nuit-mobile.jpg', 'cordon.webp', 'cordon-mobile.webp']
    .map((f) => [`/theatre/${f}`, [640, 1080, 1600, 2560]]),
  ['/theatre/masques.webp', [384, 640, 1200]],
  ...readdirSync('public/equipe').map((f) => [`/equipe/${f}`, [256, 384, 640]]),
  ['/logo-tedximtparis.png', [256, 640]],
];

rmSync('public/img', { recursive: true, force: true });
mkdirSync('public/img');
const tailles = {};
for (const [src, voulues] of PHOTOS) {
  const { width } = await sharp(`public${src}`).metadata();
  const largeurs = [...new Set(voulues.map((l) => Math.min(l, width)))];
  tailles[src] = largeurs;
  for (const l of largeurs) {
    const nom = src.split('/').pop().replace(/\.\w+$/, '');
    await sharp(`public${src}`).resize(l).webp({ quality: 86, alphaQuality: 95, effort: 6, smartSubsample: true }).toFile(`public/img/${nom}-${l}.webp`);
  }
}
writeFileSync('src/lib/tailles-images.json', `${JSON.stringify(tailles, null, 1)}\n`);
console.log(`${Object.keys(tailles).length} photos préparées`);
