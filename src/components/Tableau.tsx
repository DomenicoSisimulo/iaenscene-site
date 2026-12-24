import { Drapes } from './Loges';

/*
 * Le thème en théâtre d'ombres : trois arches, et un seul fil rouge qui les traverse.
 * Il part de la main de l'oratrice, passe de l'un à l'autre, puis devient le câble du pont que l'équipe construit.
 * Les ombres sont des tracés vectoriels rangés dans public/theatre/ombres.
 */
const SCENES = {
  inspirer: {
    alt: 'Une oratrice sur le rond rouge, face à la salle.',
    fil: 'M251 106C264 78 298 80 304 112S316 214 400 214',
  },
  connecter: {
    alt: 'Deux personnes se serrent la main, chacune entourée d’une troisième.',
    fil: 'M0 214C16 214 26 196 60 178S110 140 137 139S166 176 200 188S238 150 262 138S318 160 342 180S384 214 400 214',
  },
  collaborer: {
    alt: 'Quatre personnes autour d’une table construisent la maquette d’un pont.',
    fil: 'M0 214C20 214 44 214 62 206S92 204 108 204C132 200 152 178 161 150Q200 224 239 150C248 178 268 200 292 204',
  },
} as const;

const ARC = 'M24 322V128A176 106 0 0 1 376 128V322';
const FESTONS = 7;
const PAS = 352 / FESTONS;
const lambrequin = (dy: number) =>
  Array.from({ length: FESTONS }, (_, k) => `Q${(24 + PAS * (k + 0.5)).toFixed(1)} ${78 + dy} ${(24 + PAS * (k + 1)).toFixed(1)} ${58 + dy}`).join('');
// Les suspentes du pont, du câble au tablier : le câble est la parabole Q du fil.
const SUSPENTES = Array.from({ length: 9 }, (_, i) => (i + 1) / 10).map((t) => [161 + 78 * t, 150 + 148 * t * (1 - t)]);

export default function Tableau({ scene }: { scene: keyof typeof SCENES }) {
  const { alt, fil } = SCENES[scene];
  const id = (n: string) => `${scene}-${n}`;
  return (
    <svg className="tableau" viewBox="0 0 400 344" role="img" aria-label={alt}>
      <defs>
        <radialGradient id={id('lumiere')} cx="0.5" cy="0.6" r="0.66">
          <stop offset="0" stopColor="#fff0cf" />
          <stop offset="0.4" stopColor="#f6c67c" />
          <stop offset="0.75" stopColor="#b5521f" />
          <stop offset="1" stopColor="#4a0e0a" />
        </radialGradient>
        <linearGradient id={id('velours')} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#3a0205" />
          <stop offset="1" stopColor="#8f0d17" />
        </linearGradient>
        <linearGradient id={id('faisceau')} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fffaf0" stopOpacity="0.9" />
          <stop offset="1" stopColor="#fffaf0" stopOpacity="0.25" />
        </linearGradient>
        <filter id={id('flou')} x="-10%" y="-20%" width="120%" height="150%"><feGaussianBlur stdDeviation="5" /></filter>
        <clipPath id={id('baie')}><path d={`${ARC}Z`} /></clipPath>
      </defs>
      <g clipPath={`url(#${id('baie')})`}>
        <path d={`${ARC}Z`} fill={`url(#${id('lumiere')})`} />
        {scene === 'inspirer' ? (
          <>
            <path d="M186 20H214L262 262H138Z" fill={`url(#${id('faisceau')})`} filter={`url(#${id('flou')})`} />
            <path d="M24 256H376V322H24Z" fill="#5c1a0c" />
            <ellipse cx="200" cy="262" rx="62" ry="9" fill="#eb0028" />
          </>
        ) : (
          <path d="M24 306H376V322H24Z" fill="#5c1a0c" />
        )}
        <image href={`/theatre/ombres/${scene}.svg`} width="400" height="340" />
        {scene === 'collaborer' && (
          <>
            <path d="M128 200H272V204H128ZM159 148H163V209H159ZM237 148H241V209H237Z" />
            <path d={SUSPENTES.map(([x, y]) => `M${x.toFixed(1)} ${y.toFixed(1)}V200`).join('')} stroke="#eb0028" strokeWidth="0.9" />
          </>
        )}
        <g transform="translate(200 0)">
          <Drapes id={id('drape')} d={176} haut={20} bas={322} large={30} />
        </g>
        <path d={`M24 66${lambrequin(8)}V0H24Z`} fill="#000" fillOpacity="0.5" filter={`url(#${id('flou')})`} />
        <path d={`M24 58${lambrequin(0)}V0H24Z`} fill={`url(#${id('velours')})`} />
        {[-10, -20, -30].map((dy) => (
          <path key={dy} d={`M24 ${58 + dy}${lambrequin(dy)}`} fill="none" stroke="#2a0204" strokeOpacity="0.75" strokeWidth="1.6" />
        ))}
        <path d={`M24 61${lambrequin(3)}`} fill="none" stroke="#d9c08c" strokeWidth="6.5" strokeDasharray="1 0.9" />
        <path d={`M24 57.5${lambrequin(-0.5)}`} fill="none" stroke="#ecd9ae" strokeWidth="1.2" />
      </g>
      {/* L'arche, ses colonnes et le sol : les trois tableaux se touchent et forment une galerie. */}
      <g fill="none" stroke="#f5eee2">
        <path d={ARC} strokeWidth="1.8" />
        <path d="M18 322V128A182 112 0 0 1 382 128V322" strokeOpacity="0.5" strokeWidth="0.8" />
        {[4, 384].map((x) => (
          <g key={x} fill="#0b0506" strokeWidth="1">
            <path d={`M${x} 322V40H${x + 12}V322Z`} />
            <path d={`M${x + 4} 314V48M${x + 8} 314V48`} strokeOpacity="0.45" strokeWidth="0.7" />
            <path d={`M${x - 3} 40H${x + 15}L${x + 16.5} 34Q${x + 12} 26 ${x + 15.5} 20H${x - 3.5}Q${x} 26 ${x - 4.5} 34Z`} />
          </g>
        ))}
        <path d="M0 4H400V14H0Z" fill="#0b0506" stroke="none" />
        <path d="M0 3.5H400M0 14.5H400M0 322H400M0 340H400" strokeWidth="1.3" />
        <path d="M0 9H400" strokeWidth="4" strokeDasharray="1.6 3.4" strokeOpacity="0.65" />
        <path d="M0 331H400" strokeWidth="0.7" strokeOpacity="0.45" />
        <g transform="translate(200 19)" fill="#0b0506">
          <path d="M-13 8C-17-5-9-14 0-14S17-5 13 8Q0 13-13 8Z" strokeWidth="1" />
          <path d="M0 9V-13M-6 9-8-10M6 9 8-10" strokeOpacity="0.8" strokeWidth="0.8" />
        </g>
      </g>
      <path className="tableau-fil" d={fil} pathLength={1} fill="none" stroke="#eb0028" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
