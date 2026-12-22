// Affiche une zone précise d'une photo déjà présente dans public/, sans créer de fichier recadré.
// La zone remplit son conteneur (équivalent de object-fit: cover). Le conteneur doit être en position: relative.
type Props = {
  src: string;
  taille: [largeur: number, hauteur: number]; // dimensions réelles du fichier
  zone: [x: number, y: number, largeur: number, hauteur: number]; // en pixels du fichier
  alt?: string; // absent = image décorative
  calage?: 'milieu' | 'haut';
};

export default function Cadrage({ src, taille, zone, alt, calage = 'milieu' }: Props) {
  return (
    <svg
      className="cadrage"
      viewBox={zone.join(' ')}
      preserveAspectRatio={calage === 'haut' ? 'xMidYMin slice' : 'xMidYMid slice'}
      focusable="false"
      {...(alt ? { role: 'img', 'aria-label': alt } : { 'aria-hidden': true })}
    >
      <image href={src} width={taille[0]} height={taille[1]} />
    </svg>
  );
}
