import localFont from 'next/font/local';

// La police punk, chargée seulement sur les pages Hackathon et Questions.
export const archivo = localFont({
  src: './fontes/archivo.woff2',
  weight: '100 900',
  declarations: [{ prop: 'font-stretch', value: '62% 125%' }],
  display: 'swap',
  variable: '--font-archivo',
});
