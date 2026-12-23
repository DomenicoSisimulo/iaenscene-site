import Link from 'next/link';

export default function Privacy() {
  return (
    <div style={{ maxWidth: '720px', margin: '0 auto', padding: '6rem 1.5rem' }}>
      <Link href="/" style={{ fontSize: '0.875rem', color: 'var(--accent)', textDecoration: 'none', display: 'block', marginBottom: '3rem' }}>← Retour</Link>
      <h1 style={{ fontSize: '2rem', fontWeight: 700, marginBottom: '3rem' }}>Politique de confidentialité</h1>

      <section style={{ marginBottom: '2.5rem' }}>
        <h2 style={{ fontSize: '1.125rem', fontWeight: 700, marginBottom: '1rem', color: 'var(--accent)' }}>Responsable du traitement</h2>
        <p style={{ color: 'var(--ink-muted)' }}>Union des élèves de l'IMT, association loi 1901 · contact@union-eleves-imt.org</p>
      </section>

      <section style={{ marginBottom: '2.5rem' }}>
        <h2 style={{ fontSize: '1.125rem', fontWeight: 700, marginBottom: '1rem', color: 'var(--accent)' }}>Données collectées</h2>
        <p style={{ color: 'var(--ink-muted)', lineHeight: 1.75 }}>
          Via le formulaire de contact : nom, entreprise, poste, nombre de participants envisagé, offre visée, message libre.<br />
          Aucune donnée sensible. Aucun cookie publicitaire. Aucun partage avec des tiers.
        </p>
      </section>

      <section style={{ marginBottom: '2.5rem' }}>
        <h2 style={{ fontSize: '1.125rem', fontWeight: 700, marginBottom: '1rem', color: 'var(--accent)' }}>Finalité et base légale</h2>
        <p style={{ color: 'var(--ink-muted)' }}>Répondre aux demandes de participation à la Journée IA & Innovation. Base légale : intérêt légitime (art. 6.1.f du RGPD).</p>
      </section>

      <section style={{ marginBottom: '2.5rem' }}>
        <h2 style={{ fontSize: '1.125rem', fontWeight: 700, marginBottom: '1rem', color: 'var(--accent)' }}>Conservation</h2>
        <p style={{ color: 'var(--ink-muted)' }}>Les données sont conservées pendant 1 an à compter de leur collecte, puis supprimées.</p>
      </section>

      <section style={{ marginBottom: '2.5rem' }}>
        <h2 style={{ fontSize: '1.125rem', fontWeight: 700, marginBottom: '1rem', color: 'var(--accent)' }}>Vos droits</h2>
        <p style={{ color: 'var(--ink-muted)', lineHeight: 1.75 }}>
          Vous disposez d'un droit d'accès, de rectification et de suppression de vos données.<br />
          Contactez-nous : contact@union-eleves-imt.org
        </p>
      </section>

      <p style={{ marginTop: '3rem', fontSize: '0.8125rem', color: 'var(--ink-faint)' }}>Dernière mise à jour : décembre 2026</p>
    </div>
  );
}
