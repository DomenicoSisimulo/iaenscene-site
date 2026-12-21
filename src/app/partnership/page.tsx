import type { Metadata } from 'next';
import DevContent from './DevContent';

export const metadata: Metadata = {
  title: 'Business Pass — TEDxIMT Paris · 1 March 2027',
  robots: { index: false, follow: false },
};

export default function DevPage() {
  return <DevContent />;
}
