'use client';

// h : hauteur du logo en pixels sur ordinateur (réduite sur téléphone, voir .ecoles dans globals.css)
const SCHOOLS = [
  { name: 'IMT Atlantique',       src: '/logos/imt-atlantique.svg',     h: 50 },
  { name: 'Télécom Paris',        src: '/logos/telecom-paris.png',      h: 60 },
  { name: 'Télécom SudParis',     src: '/logos/telecom-sudparis.svg',   h: 70 },
  { name: 'Mines Saint-Étienne',  src: '/logos/mines-stetienne.png',    h: 70 },
  { name: 'IMT Mines Alès',       src: '/logos/mines-ales.svg',         h: 50 },
  { name: 'IMT Mines Albi',       src: '/logos/mines-albi.svg',         h: 48 },
  { name: 'IMT Nord Europe',      src: '/logos/imt-nord-europe.svg',    h: 50 },
];

const ITEMS = [...SCHOOLS, ...SCHOOLS, ...SCHOOLS];

export default function SchoolTicker() {
  return (
    <div className="ecoles">
      <p>Par des étudiants de</p>
      <div className="ecoles-fenetre">
        <div className="ecoles-defile">
          {ITEMS.map((school, i) => (
            <div key={i} aria-hidden={i >= SCHOOLS.length || undefined}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={school.src}
                alt={school.name}
                style={{ '--h': `${school.h}px` } as React.CSSProperties}
                onError={(e) => {
                  const img = e.target as HTMLImageElement;
                  img.style.display = 'none';
                  const span = img.nextElementSibling as HTMLElement;
                  if (span) span.style.display = 'inline';
                }}
              />
              <span>{school.name}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
