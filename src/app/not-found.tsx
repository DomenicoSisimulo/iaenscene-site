import Link from 'next/link';
import Navigation from '@/components/Navigation';

export default function NotFound() {
  return (
    <>
      <Navigation />
      <main className="fond-velours fond-velours-plein">
        <h1>Cette page n&rsquo;existe pas</h1>
        <p>Le lien est peut-être ancien, ou l&rsquo;adresse mal recopiée.</p>
        <Link href="/" className="bouton bouton-ivoire">Revenir à l&rsquo;accueil</Link>
      </main>
    </>
  );
}
