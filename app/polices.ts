import { Archivo } from 'next/font/google';

// La police du hackathon. Sur l'accueil, elle ne sert qu'à la loge du hackathon.
export const archivo = Archivo({ subsets: ['latin'], display: 'swap', axes: ['wdth'], variable: '--font-archivo' });
