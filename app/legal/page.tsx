import Link from 'next/link';

export default function Legal() {
  return (
    <div style={{ maxWidth: '720px', margin: '0 auto', padding: '6rem 1.5rem' }}>
      <Link href="/" style={{ fontSize: '0.875rem', color: '#0066FF', textDecoration: 'none', display: 'block', marginBottom: '3rem' }}>← Retour</Link>
      <h1 style={{ fontSize: '2rem', fontWeight: 700, marginBottom: '3rem' }}>Mentions légales</h1>

      <section style={{ marginBottom: '2.5rem' }}>
        <h2 style={{ fontSize: '1.125rem', fontWeight: 700, marginBottom: '1rem', color: '#0066FF' }}>Éditeur</h2>
        <p style={{ color: 'rgba(255,255,255,0.7)', lineHeight: 1.75 }}>
          <strong style={{ color: '#fff' }}>Union des élèves de l'IMT</strong><br />
          Association loi 1901<br />
          19 place Marguerite Perey, 91120 Palaiseau<br />
          contact@union-eleves-imt.org
        </p>
      </section>

      <section style={{ marginBottom: '2.5rem' }}>
        <h2 style={{ fontSize: '1.125rem', fontWeight: 700, marginBottom: '1rem', color: '#0066FF' }}>Directeur de la publication</h2>
        <p style={{ color: 'rgba(255,255,255,0.7)' }}>Théo Pereira De Araujo, Président de l'Union des élèves de l'IMT</p>
      </section>

      <section style={{ marginBottom: '2.5rem' }}>
        <h2 style={{ fontSize: '1.125rem', fontWeight: 700, marginBottom: '1rem', color: '#0066FF' }}>Hébergement</h2>
        <p style={{ color: 'rgba(255,255,255,0.7)' }}>
          Cloudflare, Inc.<br />
          101 Townsend St, San Francisco, CA 94107, USA
        </p>
      </section>

      <section>
        <h2 style={{ fontSize: '1.125rem', fontWeight: 700, marginBottom: '1rem', color: '#0066FF' }}>Propriété intellectuelle</h2>
        <p style={{ color: 'rgba(255,255,255,0.7)', lineHeight: 1.75 }}>
          Le contenu de ce site est la propriété de l'Union des élèves de l'IMT. Toute reproduction est interdite sans autorisation préalable.
        </p>
      </section>

      <p style={{ marginTop: '3rem', fontSize: '0.8125rem', color: 'rgba(255,255,255,0.3)' }}>Dernière mise à jour : décembre 2026</p>
    </div>
  );
}
