/*
 * Le thème de la soirée, montré plutôt qu'écrit : des fils descendent des cintres, passent par les trois mots
 * et se rejoignent sur le rond rouge de la scène. Les coordonnées sont en pour cent du cadre (voir .fils-cadre).
 */
const MOTS = [
  { x: 22, y: 26, texte: 'les cultures,' },
  { x: 50, y: 43, texte: 'les disciplines' },
  { x: 76, y: 60, texte: 'et les générations\u00a0?' },
];
const BRINS = [-4, -3, -2, -1, 0, 1, 2, 3, 4];

export default function Fils() {
  return (
    <section className="fils">
      <h2>
        <span className="fils-question">Quels fils invisibles nous unissent, à travers</span>
        <span className="fils-cadre">
          <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden>
            <defs>
              <linearGradient id="fil" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="0" y2="100">
                <stop offset="0" stopColor="#f5eee2" stopOpacity="0" />
                <stop offset="0.22" stopColor="#f5eee2" stopOpacity="0.62" />
                <stop offset="0.7" stopColor="#f5eee2" stopOpacity="0.5" />
                <stop offset="1" stopColor="#eb0028" stopOpacity="0.95" />
              </linearGradient>
            </defs>
            {MOTS.flatMap(({ x, y }) =>
              BRINS.map((b) => {
                const haut = x + b * 1.5;
                const mot = x + b * 0.55;
                const bas = 50 + b * 0.75;
                return (
                  <path
                    key={`${x}${b}`}
                    d={`M${haut} 0C${haut} ${y * 0.55} ${mot} ${y * 0.6} ${mot} ${y}S${bas} ${y + (100 - y) * 0.45} ${bas} 100`}
                  />
                );
              }),
            )}
          </svg>
          {MOTS.map(({ x, y, texte }) => (
            <span key={x} className="fils-mot" style={{ left: `${x}%`, top: `${y}%` }}>{texte} </span>
          ))}
        </span>
      </h2>
      <div className="fils-rond" aria-hidden />
      <p>
        Nous sommes plus connectés que jamais, et pourtant plus isolés. TEDxIMT Paris réunit penseurs, ingénieurs,
        artistes et entrepreneurs autour de ce qui nous relie, et parfois nous divise.
      </p>
    </section>
  );
}
