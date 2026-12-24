import { Archivo } from 'next/font/google';

// La police punk, chargée seulement sur les pages Hackathon et Questions.
export const archivo = Archivo({ subsets: ['latin'], display: 'swap', axes: ['wdth'], variable: '--font-archivo' });
