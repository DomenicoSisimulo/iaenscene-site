import Link from 'next/link';

export default function Footer() {
  return (
    <footer style={{ background: 'var(--bg-dark)', color: 'rgba(246,241,233,0.5)', padding: '2rem 0' }}>
      <div className="wrap" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem', fontSize: '0.8125rem' }}>
        <span style={{ fontFamily: "'Playfair Display', Georgia, serif", color: 'rgba(246,241,233,0.7)', fontWeight: 600 }}>
          Journée de l&rsquo;IA et de l&rsquo;innovation
        </span>
        <span>Théâtre de Paris, 15&nbsp;rue&nbsp;Blanche, 75009&nbsp;Paris</span>
        <div style={{ display: 'flex', gap: '1.5rem' }}>
          <Link href="/legal" className="link-hover" style={{ color: 'inherit', textDecoration: 'none' }}>Mentions légales</Link>
          <Link href="/privacy" className="link-hover" style={{ color: 'inherit', textDecoration: 'none' }}>Confidentialité</Link>
        </div>
      </div>
    </footer>
  );
}
