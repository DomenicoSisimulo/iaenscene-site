'use client';

const SCHOOLS = [
  {
    name: 'IMT Atlantique',
    logo: 'https://www.imt-atlantique.fr/sites/default/files/ecole/logos/imtatlantique/imtatlantique-rvb.svg',
  },
  {
    name: 'Télécom Paris',
    logo: 'https://www.telecom-paris.fr/wp-content-EvDsK19/uploads/2024/01/logo_telecom_ipparis_rvb_fond_h.png',
  },
  {
    name: 'Télécom SudParis',
    logo: 'https://www.telecom-sudparis.eu/wp-content/uploads/2024/06/logo-TSP-IP.svg',
  },
  {
    name: 'Mines Saint-Étienne',
    logo: 'https://seafile.emse.fr/f/691b11042c0d42c78ef2/?dl=1',
  },
  {
    name: 'IMT Mines Alès',
    logo: 'https://www.imt-mines-ales.fr/themes/custom/boots/assets/images/logo.svg',
  },
  {
    name: 'IMT Mines Albi',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/1/10/Logo_IMT_Mines_Albi-Carmaux.svg',
  },
  {
    name: 'IMT Nord Europe',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/8/86/Logo_IMT_Nord_Europe.svg',
  },
];

// Dupliquer 3 fois pour un défilement sans fin
const ITEMS = [...SCHOOLS, ...SCHOOLS, ...SCHOOLS];

export default function SchoolTicker() {
  return (
    <div style={{ background: '#141110', borderTop: '1px solid rgba(246,241,233,0.08)', borderBottom: '1px solid rgba(246,241,233,0.08)', overflow: 'hidden', padding: '1rem 0' }}>
      {/* Texte fixe à gauche */}
      <div style={{ display: 'flex', alignItems: 'stretch' }}>
        <div style={{
          flexShrink: 0,
          display: 'flex',
          alignItems: 'center',
          padding: '0 2rem',
          borderRight: '1px solid rgba(246,241,233,0.12)',
          marginRight: '2rem',
          whiteSpace: 'nowrap',
        }}>
          <span style={{
            fontSize: '0.6875rem',
            fontWeight: 700,
            letterSpacing: '0.16em',
            textTransform: 'uppercase',
            color: 'rgba(184,146,74,0.9)',
            fontFamily: 'Inter, sans-serif',
          }}>
            Organisé par des étudiants de
          </span>
        </div>

        {/* Ticker */}
        <div style={{ overflow: 'hidden', flex: 1 }}>
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '3rem',
            animation: 'ticker 35s linear infinite',
            width: 'max-content',
          }}>
            {ITEMS.map((school, i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', flexShrink: 0 }}>
                <div style={{ height: '28px', display: 'flex', alignItems: 'center' }}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={school.logo}
                    alt={school.name}
                    style={{ height: '24px', width: 'auto', maxWidth: '120px', objectFit: 'contain', filter: 'brightness(0) invert(1)', opacity: 0.7 }}
                    onError={(e) => {
                      // Si le logo ne charge pas, afficher le nom
                      const target = e.target as HTMLImageElement;
                      target.style.display = 'none';
                      if (target.nextElementSibling) {
                        (target.nextElementSibling as HTMLElement).style.display = 'block';
                      }
                    }}
                  />
                  <span style={{
                    display: 'none',
                    fontSize: '0.8125rem',
                    fontWeight: 700,
                    color: 'rgba(246,241,233,0.65)',
                    whiteSpace: 'nowrap',
                    fontFamily: 'Inter, sans-serif',
                  }}>
                    {school.name}
                  </span>
                </div>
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
