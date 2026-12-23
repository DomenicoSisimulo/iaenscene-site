import Link from 'next/link';

export default function Legal() {
  return (
    <div style={{ maxWidth: '720px', margin: '0 auto', padding: '6rem 1.5rem' }}>
      <Link href="/" style={{ fontSize: '0.875rem', color: 'var(--accent)', textDecoration: 'none', display: 'block', marginBottom: '3rem' }}>← Retour</Link>
      <h1 style={{ fontSize: '2rem', fontWeight: 700, marginBottom: '3rem' }}>Mentions légales</h1>

      <section style={{ marginBottom: '2.5rem' }}>
        <h2 style={{ fontSize: '1.125rem', fontWeight: 700, marginBottom: '1rem', color: 'var(--accent)' }}>Éditeur</h2>
        <p style={{ color: 'var(--ink-muted)', lineHeight: 1.75 }}>
          <strong style={{ color: 'var(--ink)' }}>Union des élèves de l'IMT</strong><br />
          Association loi 1901<br />
          19 place Marguerite Perey, 91120 Palaiseau<br />
          contact@union-eleves-imt.org
        </p>
      </section>

      <section style={{ marginBottom: '2.5rem' }}>
        <h2 style={{ fontSize: '1.125rem', fontWeight: 700, marginBottom: '1rem', color: 'var(--accent)' }}>Directeur de la publication</h2>
        <p style={{ color: 'var(--ink-muted)' }}>Théo Pereira De Araujo, Président de l'Union des élèves de l'IMT</p>
      </section>

      <section style={{ marginBottom: '2.5rem' }}>
        <h2 style={{ fontSize: '1.125rem', fontWeight: 700, marginBottom: '1rem', color: 'var(--accent)' }}>Hébergement</h2>
        <p style={{ color: 'var(--ink-muted)' }}>
          Cloudflare, Inc.<br />
          101 Townsend St, San Francisco, CA 94107, USA
        </p>
      </section>

      <section>
        <h2 style={{ fontSize: '1.125rem', fontWeight: 700, marginBottom: '1rem', color: 'var(--accent)' }}>Propriété intellectuelle</h2>
        <p style={{ color: 'var(--ink-muted)', lineHeight: 1.75 }}>
          Le contenu de ce site est la propriété de l'Union des élèves de l'IMT. Toute reproduction est interdite sans autorisation préalable.
        </p>
      </section>

      <p style={{ marginTop: '3rem', fontSize: '0.8125rem', color: 'var(--ink-faint)' }}>Dernière mise à jour : décembre 2026</p>
    </div>
  );
}
