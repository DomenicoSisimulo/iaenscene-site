/*
 * Le plan d'un théâtre à l'italienne vu de dessus : la scène en bas, la salle en fer à cheval, ses loges et ses rangs.
 * Le même plan est repris trois fois ; seul change le trajet du fil rouge.
 */
type Point = [number, number];
const r = (n: number) => Math.round(n * 10) / 10;
const f = ([x, y]: Point) => `${r(x)} ${r(y)}`;

const CX = 200;
const CY = 178;
const RAYON = 152;
const PIED = (28 * Math.PI) / 180; // le cercle descend de 28° sous son centre, puis les murs filent vers la scène
const MUR = 97;
const ORATEUR: Point = [200, 366];

/** Un point du fer à cheval, t allant de 0 (pied gauche) à 1 (pied droit), décalé de d vers l'intérieur. */
function contour(t: number, d = 0): Point {
  const arc = (Math.PI + 2 * PIED) * RAYON;
  const s = t * (arc + 2 * MUR);
  const cote = (u: number, signe: number): Point => {
    const x = CX + signe * ((RAYON - d) * Math.cos(PIED) - u * Math.sin(PIED));
    return [x, CY + (RAYON - d) * Math.sin(PIED) + u * Math.cos(PIED)];
  };
  if (s < MUR) return cote(MUR - s, -1);
  if (s > MUR + arc) return cote(s - MUR - arc, 1);
  const a = Math.PI + PIED - (s - MUR) / RAYON;
  return [CX + (RAYON - d) * Math.cos(a), CY - (RAYON - d) * Math.sin(a)];
}
const trace = (d: number) => `M${Array.from({ length: 97 }, (_, i) => f(contour(i / 96, d))).join('L')}`;

const CLOISONS = 22;
const LOGES: Point[] = Array.from({ length: CLOISONS }, (_, i) => contour((i + 0.5) / CLOISONS, 12));

const dansLaSalle = ([x, y]: Point, marge: number) => {
  const yPied = CY + RAYON * Math.sin(PIED);
  if (y <= yPied) return Math.hypot(x - CX, y - CY) < RAYON - marge;
  return Math.abs(x - CX) < RAYON * Math.cos(PIED) - (y - yPied) * Math.tan(PIED) - marge;
};
const FAUTEUILS: Point[] = [];
for (let rayon = 84; rayon <= 304; rayon += 20) {
  const pas = 13 / rayon;
  for (let k = -40; k <= 40; k++) {
    const a = (k + 0.5) * pas;
    if (Math.abs(a) > 1.2) continue;
    const p: Point = [ORATEUR[0] + rayon * Math.sin(a), ORATEUR[1] - rayon * Math.cos(a)];
    // une allée centrale et une allée à mi-salle
    if (Math.abs(p[0] - CX) > 8 && rayon !== 184 && dansLaSalle(p, 38)) FAUTEUILS.push(p);
  }
}
const siege = (p: Point) => {
  const a = Math.atan2(p[0] - ORATEUR[0], ORATEUR[1] - p[1]);
  const dx = 4 * Math.cos(a);
  const dy = 4 * Math.sin(a);
  return `M${f([p[0] - dx, p[1] - dy])}L${f([p[0] + dx, p[1] + dy])}`;
};

const FILS = {
  // une idée part de la scène et touche chaque fauteuil
  inspirer: [...FAUTEUILS.filter((_, i) => i % 2 === 0), ...LOGES].map((p) => `M${f(ORATEUR)}L${f(p)}`),
  // elle circule d'une loge à l'autre, à travers la salle
  connecter: LOGES.flatMap((p, i) =>
    [5, 8, 11, 14, 17].flatMap((saut) => (LOGES[i + saut] ? [`M${f(p)}L${f(LOGES[i + saut])}`] : [])),
  ),
  // tous les fils reviennent, se rassemblent et n'en font plus qu'un
  collaborer: [...LOGES, ...FAUTEUILS.filter((_, i) => i % 3 === 0)]
    .filter((p) => p[1] < 268)
    .sort((a, b) => a[0] - b[0])
    .map((p, i, tous) => {
      const x = 200 + ((i / (tous.length - 1)) * 2 - 1) * 5;
      return `M${f(p)}C${r(p[0] + (200 - p[0]) * 0.35)} ${r(p[1] + (300 - p[1]) * 0.35)} ${r(x)} ${r(Math.max(225, p[1]))} ${r(x)} 300`;
    }),
};
const TORON = [0, 1, 2].map((k) => {
  const pts = Array.from({ length: 45 }, (_, i) => {
    const y = 299 + (58 * i) / 44;
    return f([200 + 5 * Math.sin((i / 44) * Math.PI * 7 + (k * 2 * Math.PI) / 3), y]);
  });
  return `M${pts.join('L')}`;
});

export default function PlanSalle({ fil }: { fil: keyof typeof FILS }) {
  return (
    <svg className="plan" viewBox="0 0 400 446" aria-hidden>
      <g fill="none" stroke="#f5eee2">
        <path d={trace(0)} strokeWidth="1.5" />
        <path d={trace(-5)} strokeWidth="0.6" strokeOpacity="0.55" />
        <path d={trace(24)} strokeWidth="1" />
        <path
          d={Array.from({ length: CLOISONS + 1 }, (_, i) => `M${f(contour(i / CLOISONS, 0))}L${f(contour(i / CLOISONS, 24))}`).join('')}
          strokeWidth="0.7"
          strokeOpacity="0.75"
        />
        <path d={FAUTEUILS.map(siege).join('')} strokeWidth="2.2" strokeOpacity="0.42" />
        {/* La scène : le nez de scène, les murs, les châssis des coulisses. */}
        <path d="M111 335Q200 317 289 335" strokeWidth="1.5" />
        <path d="M111 340Q200 322 289 340" strokeWidth="0.6" strokeOpacity="0.55" />
        <path d="M111 335H54V440H346V335H289" strokeWidth="1.5" />
        <path d="M76 358l26-7M76 380l26-7M76 402l26-7M76 424l26-7M324 358l-26-7M324 380l-26-7M324 402l-26-7M324 424l-26-7" strokeWidth="1" strokeOpacity="0.7" />
        <path d="M112 432H288" strokeWidth="0.8" strokeOpacity="0.6" strokeDasharray="5 4" />
      </g>
      <g className="plan-fils" fill="none" stroke="#eb0028">
        {FILS[fil].map((d) => <path key={d} d={d} pathLength={1} />)}
        {fil === 'collaborer' && TORON.map((d) => <path key={d} d={d} pathLength={1} className="plan-toron" />)}
      </g>
      {fil === 'connecter' && LOGES.map((p) => <circle key={f(p)} cx={r(p[0])} cy={r(p[1])} r="2.4" fill="#f5eee2" />)}
      <circle cx={ORATEUR[0]} cy={ORATEUR[1]} r="10" fill="#eb0028" />
    </svg>
  );
}
