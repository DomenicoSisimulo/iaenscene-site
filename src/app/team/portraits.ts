import { existsSync } from 'node:fs';
import { join } from 'node:path';

/*
 * Portraits détourés (PNG à fond transparent) dans public/equipe, nommés d'après la personne :
 * « Théo Menoux » donne theo-menoux.png. Il suffit d'y déposer un fichier pour qu'il s'affiche devant le X.
 */
const ALIAS: Record<string, string> = { theo: 'theo-pereira' };

export function portraitDetoure(nom: string): string | null {
  const slug = nom
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
  const fichier = `${ALIAS[slug] ?? slug}.png`;
  return existsSync(join(process.cwd(), 'public', 'equipe', fichier)) ? `/equipe/${fichier}` : null;
}
