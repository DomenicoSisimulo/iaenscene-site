import type { Speaker } from '@/types/database';

const THEMES = ['Social', 'Technologie', 'Environnement', 'Sciences', 'Culture'];

/*
 * Tant qu'aucun conférencier n'est publié : cinq loges, rideau tiré, une par
 * thème. Dès qu'un conférencier est publié dans l'admin, sa loge s'ouvre sur son portrait.
 */
export default function Loges({ speakers }: { speakers: Speaker[] }) {
  if (speakers.length === 0) {
    return (
      <ul className="loges loges-fermees">
        {THEMES.map((theme) => (
          <li key={theme}>
            <div className="loge" aria-hidden />
            <p className="loge-nom">{theme}</p>
          </li>
        ))}
      </ul>
    );
  }
  return (
    <ul className="loges">
      {speakers.map((s) => (
        <li key={s.id}>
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
