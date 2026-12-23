import './papier.css';

// Lettres découpées dans des papiers différents, comme sur une affiche punk.
// Chaque lettre : [caractère, papier, police, rotation en degrés, décalage vertical en % de la ligne]
export type Lettre = [string, 'jaune' | 'rose' | 'noir' | 'blanc' | 'velours' | 'nuit', 'large' | 'serree' | 'theatre', number, number];

export default function Decoupe({ lettres, className = '' }: { lettres: Lettre[]; className?: string }) {
  return (
    <span className={`mot ${className}`} aria-hidden="true">
      {lettres.map(([lettre, papier, police, r, y], i) => (
        <span key={i} className={`lettre papier-${papier} lettre-${police}`} style={{ transform: `translateY(${y}%) rotate(${r}deg)` }}>{lettre}</span>
      ))}
    </span>
  );
}
