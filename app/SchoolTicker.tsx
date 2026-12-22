'use client';

const SCHOOLS = [
  { name: 'IMT Atlantique',       src: '/logos/imt-atlantique.svg',     h: 28 },
  { name: 'Télécom Paris',        src: '/logos/telecom-paris.png',       h: 36 },
  { name: 'Télécom SudParis',     src: '/logos/telecom-sudparis.svg',    h: 32 },
  { name: 'Mines Saint-Étienne',  src: '/logos/mines-stetienne.png',     h: 36 },
  { name: 'IMT Mines Alès',       src: '/logos/mines-ales.svg',          h: 28 },
  { name: 'IMT Mines Albi',       src: '/logos/mines-albi.svg',          h: 28 },
  { name: 'IMT Nord Europe',      src: '/logos/imt-nord-europe.svg',     h: 28 },
];

const ITEMS = [...SCHOOLS, ...SCHOOLS, ...SCHOOLS];

export default function SchoolTicker() {
  return (
    <div style={{ background: '#fff', borderBottom: '1px solid rgba(20,17,16,0.08)', overflow: 'hidden', padding: '1.125rem 0' }}>
      <div style={{ display: 'flex', alignItems: 'center' }}>

        {/* Label fixe */}
        <div style={{ flexShrink: 0, paddingLeft: '2.5rem', paddingRight: '2.5rem', borderRight: '1px solid rgba(20,17,16,0.1)', marginRight: '2.5rem', whiteSpace: 'nowrap' }}>
          <span style={{ fontSize: '0.625rem', fontWeight: 700, letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--gold)', fontFamily: 'Inter, sans-serif' }}>
            Par des étudiants de
          </span>
        </div>

        {/* Ticker logos */}
        <div style={{ overflow: 'hidden', flex: 1 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0', animation: 'ticker 36s linear infinite', width: 'max-content' }}>
            {ITEMS.map((school, i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'center', flexShrink: 0, padding: '0 2.5rem' }}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={school.src}
                  alt={school.name}
                  style={{ height: `${school.h}px`, width: 'auto', maxWidth: '150px', objectFit: 'contain', display: 'block' }}
                  onError={(e) => {
                    const img = e.target as HTMLImageElement;
                    img.style.display = 'none';
                    const span = img.nextElementSibling as HTMLElement;
                    if (span) span.style.display = 'inline';
                  }}
                />
                <span style={{ display: 'none', fontSize: '0.8rem', fontWeight: 600, color: 'var(--ink-muted)', whiteSpace: 'nowrap', fontFamily: "'Playfair Display', Georgia, serif", fontStyle: 'italic' }}>
                  {school.name}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        @keyframes ticker {
          0%   { transform: translateX(0); }
          100% { transform: translateX(calc(-100% / 3)); }
        }
        @media (prefers-reduced-motion: reduce) {
          div[style*="animation: ticker"] { animation: none; }
        }
      `}</style>
    </div>
  );
}
