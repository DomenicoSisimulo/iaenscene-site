import { EVENEMENT } from '@/lib/evenement';
import type { Speaker } from '@/types/database';

/* Deux étages de loges au rideau tiré, une loge par talk ; celle du duo est double, au centre du premier balcon. */
function LogesFermees() {
  const simples = EVENEMENT.talks - 1;
  const aile = Math.min(2, Math.floor(simples / 2));
  const loge = (cle: string, duo = false) => <span key={cle} className={duo ? 'loge-close loge-duo' : 'loge-close'} />;
  const rangee = (n: number, nom: string) => Array.from({ length: n }, (_, i) => loge(`${nom}${i}`));

  return (
    <div className="balcons" aria-hidden>
      <div className="etage">{rangee(simples - 2 * aile, 'haut')}</div>
      <div className="etage">
        {rangee(aile, 'gauche')}
        {loge('duo', true)}
        {rangee(aile, 'droite')}
      </div>
    </div>
  );
}

/*
 * Dès qu'un conférencier est publié dans l'admin, sa loge s'ouvre sur son portrait.
 * Pour un duo : une seule fiche, « Prénom Nom et Prénom Nom », et la loge devient double.
 */
export default function Loges({ speakers }: { speakers: Speaker[] }) {
  if (speakers.length === 0) return <LogesFermees />;
  return (
    <ul className="loges">
      {speakers.map((s) => (
        <li key={s.id} className={/ (et|&) /.test(s.name) ? 'duo' : undefined}>
          <div className="loge">
            {/* eslint-disable-next-line @next/next/no-img-element -- hébergeur libre, choisi dans l'admin */}
            {s.image_url && <img src={s.image_url} alt={s.name} loading="lazy" />}
          </div>
          <p className="loge-nom">{s.name}</p>
          <p className="loge-titre">{s.title}</p>
        </li>
      ))}
    </ul>
  );
}
