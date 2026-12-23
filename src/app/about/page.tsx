import type { Metadata } from 'next';
import AboutContent from './AboutContent';

export const metadata: Metadata = { title: 'Le projet' };

// Texte figé dans le code : la valeur 'about_text' de site_settings contenait
// encore les anciennes mentions et n'est plus affichée.
export default function About() {
  return <AboutContent />;
}
