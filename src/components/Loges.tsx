import type { ReactNode } from 'react';
import type { Speaker } from '@/types/database';

/*
 * L'élévation des loges : le trait et les moulures sont vectoriels, seul le velours est une photo.
 * Une loge par talk, celle du duo est double. Les conférenciers y attendent en ombres (public/theatre/ombres)
 * jusqu'à l'annonce de leurs noms.
 */
const r = (n: number) => Math.round(n * 10) / 10;
const LARGEUR = 130;
const HAUTEUR = 178;
const PILASTRE = 22;
const TRAVEE = LARGEUR + PILASTRE;
const GRANDE = 3 * LARGEUR + 2 * PILASTRE; // la loge du duo occupe trois travées : les deux étages restent alignés
const MILIEU = 435;
const DEMI = (5 * TRAVEE + PILASTRE) / 2;
const ETAGES = [
  { y: 240, loges: [LARGEUR, GRANDE, LARGEUR], ombres: ['loge-1', 'loge-duo', 'loge-3'] },
  { y: 516, loges: [LARGEUR, LARGEUR, LARGEUR, LARGEUR, LARGEUR], ombres: ['loge-4', 'loge-5', 'loge-2', 'loge-6', 'loge-7'] },
];
const FLECHE = 20;

function Etage({ y, loges, ombres, rang }: (typeof ETAGES)[number] & { rang: number }) {
  const gauche = MILIEU - DEMI;
  // Le balcon est vu de la scène : ses extrémités viennent vers nous et remontent.
  const h = (x: number) => y - FLECHE * ((x - MILIEU) / DEMI) ** 2;
  const pose = (x: number) => {
    const pente = (-2 * FLECHE * (x - MILIEU)) / DEMI ** 2;
    return `translate(${r(x)} ${r(h(x))}) skewY(${r((Math.atan(pente) * 180) / Math.PI)})`;
  };
  const ligne = (d: number, deb = 0) => {
    const pts = Array.from({ length: 41 }, (_, i) => {
      const x = MILIEU - DEMI - deb + (2 * (DEMI + deb) * i) / 40;
      return `${r(x)} ${r(h(x) + d)}`;
    });
    return `M${pts.join('L')}`;
  };
  const bande = (d1: number, d2: number, deb = 0) =>
    `${ligne(d1, deb)}L${ligne(d2, deb).slice(1).split('L').reverse().join('L')}Z`;

  const centres: number[] = [];
  const pilastres: number[] = [gauche + PILASTRE / 2];
  let x = gauche + PILASTRE;
  for (const l of loges) {
    centres.push(x + l / 2);
    x += l + PILASTRE;
    pilastres.push(x - PILASTRE / 2);
  }

  return (
    <g>
      <path d={bande(-HAUTEUR - 13, 2, -5)} fill="url(#loge-mur)" />
      {centres.map((cx, i) => {
        const l = loges[i];
        const d = l / 2;
        const arc = 46;
        const baie = (e: number) =>
          `M${-d - e} 0V${-(HAUTEUR - arc)}A${d + e} ${arc + e} 0 0 1 ${d + e} ${-(HAUTEUR - arc)}V0`;
        const duo = l > LARGEUR;
        const festons = duo ? 7 : 3;
        const pas = l / festons;
        const bas = -HAUTEUR + 32;
        const cle = `loge${rang}${i}`;
        const chute = (dy: number) =>
          Array.from({ length: festons }, (_, k) => `Q${r(-d + pas * (k + 0.5))} ${bas + 24 + dy} ${r(-d + pas * (k + 1))} ${bas + dy}`).join('');
        return (
          <g key={cle} transform={pose(cx)}>
            <clipPath id={cle}>
              <path d={`${baie(0)}Z`} />
            </clipPath>
            <g clipPath={`url(#${cle})`}>
              <path d={`${baie(0)}Z`} fill="url(#loge-lumiere)" />
              <image href={`/theatre/ombres/${ombres[i]}.svg`} x={duo ? -141 : -65} y={-118} width={duo ? 282 : 130} height={124} />
              <Drapes id={`drape${rang}${i}`} d={d} haut={-HAUTEUR} bas={0} large={duo ? 62 : 25} />
              <path d={`${baie(4)}Z`} fill="none" stroke="#1a0203" strokeOpacity="0.7" strokeWidth="14" filter="url(#loge-flou)" />
              {/* Le lambrequin : trois festons de velours et leur frange. */}
              <path d={`M${-d} ${bas + 7}${chute(7)}V${-HAUTEUR}H${-d}Z`} fill="#000" fillOpacity="0.55" filter="url(#loge-flou-court)" />
              <path d={`M${-d} ${bas}${chute(0)}V${-HAUTEUR}H${-d}Z`} fill="url(#loge-lambrequin)" />
              {[-9, -18, -27].map((dy) => (
                <path key={dy} d={`M${-d} ${bas + dy}${chute(dy)}`} fill="none" stroke="#2a0204" strokeOpacity="0.75" strokeWidth="1.6" />
              ))}
              <path d={`M${-d} ${bas + 2.5}${chute(2.5)}`} fill="none" stroke="#d9c08c" strokeWidth="6" strokeDasharray="0.9 0.8" />
              <path d={`M${-d} ${bas - 0.5}${chute(-0.5)}`} fill="none" stroke="#ecd9ae" strokeWidth="1.2" />
            </g>
            <path d={baie(1)} fill="none" stroke="#f5eee2" strokeWidth="1.6" />
            <path d={baie(5.5)} fill="none" stroke="#f5eee2" strokeOpacity="0.5" strokeWidth="0.7" />
            {/* La clé de l'arc, en coquille. */}
            <g transform={`translate(0 ${-HAUTEUR - 3})`} stroke="#f5eee2" strokeWidth="0.9" fill="#0b0506">
              <path d="M-9 5C-12-4-6-11 0-11S12-4 9 5Q0 9-9 5Z" />
              <path d="M0 6V-10M-4 6-6-7M4 6 6-7" fill="none" strokeOpacity="0.8" strokeWidth="0.7" />
            </g>
          </g>
        );
      })}

      {pilastres.map((px) => (
        <g key={px} transform={pose(px)} stroke="#f5eee2" fill="#0b0506">
          <path d={`M-6 0V${-HAUTEUR + 8}H6V0Z`} strokeWidth="0.9" />
          <path d={`M-2.2-6V${-HAUTEUR + 16}M2.2-6V${-HAUTEUR + 16}`} strokeOpacity="0.45" strokeWidth="0.7" />
          <path d={`M-9 ${-HAUTEUR + 8}H9L10.5 ${-HAUTEUR + 3}Q6 ${-HAUTEUR - 4} 9.5 ${-HAUTEUR - 9}H-9.500Q-6 ${-HAUTEUR - 4}-10.5 ${-HAUTEUR + 3}Z`} strokeWidth="0.9" />
          <path d={`M-11.5 ${-HAUTEUR - 9}H11.500V${-HAUTEUR - 13}H-11.500Z`} strokeWidth="0.9" />
        </g>
      ))}

      {/* La corniche portée par les pilastres. */}
      <path d={bande(-HAUTEUR - 25, -HAUTEUR - 13, 4)} fill="#0b0506" stroke="#f5eee2" strokeWidth="1.1" />
      <path d={ligne(-HAUTEUR - 18, 3)} fill="none" stroke="#f5eee2" strokeWidth="4" strokeDasharray="1.6 3.4" strokeOpacity="0.65" />
      <path d={ligne(-HAUTEUR - 28, 8)} fill="none" stroke="#f5eee2" strokeWidth="1.4" />

      {/* Le devant du balcon : accoudoir de velours, guirlandes et coquilles. */}
      <path d={bande(6, 60, 9)} fill="url(#loge-stuc)" stroke="#f5eee2" strokeWidth="1.1" />
      <path d={ligne(1, 12)} fill="none" stroke="#3d0205" strokeWidth="13" strokeLinecap="round" />
      <path d={ligne(0, 12)} fill="none" stroke="#a30d18" strokeWidth="8.5" strokeLinecap="round" />
      <path d={ligne(-2.4, 10)} fill="none" stroke="#e0444c" strokeOpacity="0.55" strokeWidth="1.3" strokeLinecap="round" />
      <path d={ligne(11, 9)} fill="none" stroke="#f5eee2" strokeWidth="1.3" />
      <path d={ligne(14.5, 9)} fill="none" stroke="#f5eee2" strokeOpacity="0.45" strokeWidth="0.7" />
      <path d={ligne(53, 8)} fill="none" stroke="#f5eee2" strokeOpacity="0.45" strokeWidth="0.7" />
      <path d={ligne(56, 8)} fill="none" stroke="#f5eee2" strokeWidth="3.2" strokeDasharray="1.2 3.2" strokeOpacity="0.7" />
      <path d={ligne(60, 10)} fill="none" stroke="#f5eee2" strokeWidth="1.5" />
      <clipPath id={`balcon${rang}`}>
        <path d={bande(6, 60, 4)} />
      </clipPath>
      <g clipPath={`url(#balcon${rang})`}>
        {[-2, -1, 0, 1, 2].map((k) => (
          <g key={k} transform={pose(MILIEU + k * TRAVEE)} fill="none" stroke="#f5eee2" strokeWidth="0.9">
            <path d="M-76 20Q-38 35 0 20Q38 35 76 20" strokeWidth="2.4" strokeDasharray="0.1 3.1" strokeLinecap="round" />
            <path d="M-76 20Q-38 30 0 20Q38 30 76 20" strokeOpacity="0.4" strokeWidth="0.6" />
            <path d="M-25 52C-25 38-13 30 0 30S25 38 25 52M-20 52C-20 42-11 35 0 35S20 42 20 52" />
            <path d="M0 52V35M-7 52-5.5 36M7 52 5.5 36M-13.5 52-11 39M13.5 52 11 39" strokeOpacity="0.6" strokeWidth="0.7" />
            <path d="M-25 52C-34 52-40 48-40 43S-33 38-32 43M25 52C34 52 40 48 40 43S33 38 32 43" strokeWidth="0.8" />
            <circle cx="0" cy="20" r="2.6" fill="#0b0506" />
          </g>
        ))}
      </g>
      {/* Les globes allumés, entre deux guirlandes. */}
      {[-3, -2, -1, 0, 1, 2].map((k) => MILIEU + (k + 0.5) * TRAVEE).map((px) => (
        <g key={px} transform={`translate(${r(px)} ${r(h(px) + 20)})`}>
          <circle r="30" fill="url(#loge-lueur)" />
          <circle r="3.2" fill="#fff6df" />
        </g>
      ))}
    </g>
  );
}

/** Deux pans de velours retenus sur les côtés d'une baie de demi-largeur d. */
export function Drapes({ id, d, haut, bas, large }: { id: string; d: number; haut: number; bas: number; large: number }) {
  const h = bas - haut;
  const noeud = bas - h * 0.3;
  const pan = `M${-d - 2} ${haut}H${r(-d + large * 1.35)}C${r(-d + large * 1.25)} ${r(haut + h * 0.4)} ${r(-d + large * 0.75)} ${r(noeud - h * 0.1)} ${r(-d + large * 0.4)} ${r(noeud)}C${r(-d + large * 0.62)} ${r(noeud + h * 0.1)} ${r(-d + large * 0.66)} ${r(bas - h * 0.08)} ${r(-d + large * 0.68)} ${bas}H${-d - 2}Z`;
  return (
    <>
      <clipPath id={id}>
        <path d={pan} />
      </clipPath>
      {[1, -1].map((sens) => (
        <g key={sens} transform={`scale(${sens} 1)`}>
          <g clipPath={`url(#${id})`}>
            <image href="/theatre/velours.jpg" x={r(-d - large)} y={haut} width={r(h * 1.05)} height={r(h * 1.05)} preserveAspectRatio="none" />
            <path d={pan} fill="none" stroke="#000" strokeOpacity="0.55" strokeWidth="5" />
          </g>
          <path d={pan} fill="none" stroke="#e0444c" strokeOpacity="0.5" strokeWidth="0.7" />
          <path d={`M${-d} ${r(noeud - 3)}Q${r(-d + large * 0.2)} ${r(noeud + 3)} ${r(-d + large * 0.42)} ${r(noeud - 1)}`} fill="none" stroke="#ecd9ae" strokeWidth="2" />
        </g>
      ))}
    </>
  );
}

function LogesEnAttente(): ReactNode {
  return (
    <svg className="elevation" viewBox="0 0 870 586" aria-hidden>
      <defs>
        <radialGradient id="loge-lumiere" cx="0.5" cy="0.62" r="0.72">
          <stop offset="0" stopColor="#ffe9bf" />
          <stop offset="0.45" stopColor="#f0b765" />
          <stop offset="0.8" stopColor="#a4481d" />
          <stop offset="1" stopColor="#4a0e0a" />
        </radialGradient>
        <linearGradient id="loge-lambrequin" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#3a0205" />
          <stop offset="1" stopColor="#8f0d17" />
        </linearGradient>
        <linearGradient id="loge-stuc" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#1d1210" />
          <stop offset="1" stopColor="#0a0605" />
        </linearGradient>
        <radialGradient id="loge-lueur">
          <stop offset="0" stopColor="#ffe3ad" stopOpacity="0.6" />
          <stop offset="0.35" stopColor="#ffcf86" stopOpacity="0.16" />
          <stop offset="1" stopColor="#ffcf86" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="loge-mur" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#120304" />
          <stop offset="1" stopColor="#2a0508" />
        </linearGradient>
        <filter id="loge-flou" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="7" /></filter>
        <filter id="loge-flou-court" x="-10%" y="-20%" width="120%" height="150%"><feGaussianBlur stdDeviation="3.5" /></filter>
      </defs>
      {ETAGES.map((e, i) => <Etage key={e.y} {...e} rang={i} />)}
    </svg>
  );
}

/*
 * Dès qu'un conférencier est publié dans l'admin, son portrait remplace les loges en ombres.
 * Pour un duo : une seule fiche, « Prénom Nom et Prénom Nom », et l'arche devient double.
 */
export default function Loges({ speakers }: { speakers: Speaker[] }) {
  if (speakers.length === 0) return <LogesEnAttente />;
  return (
    <ul className="loges">
      {speakers.map((s) => (
        <li key={s.id} className={/ (et|&) /.test(s.name) ? 'duo' : undefined}>
          <figure className="arche">
            {/* eslint-disable-next-line @next/next/no-img-element -- hébergeur libre, choisi dans l'admin */}
            {s.image_url && <img src={s.image_url} alt={s.name} loading="lazy" />}
          </figure>
          <p className="loge-nom">{s.name}</p>
          <p className="loge-titre">{s.title}</p>
        </li>
      ))}
    </ul>
  );
}
