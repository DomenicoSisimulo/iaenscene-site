import Image from 'next/image';

/*
 * Le thème de la soirée : la salle éteinte, trois fauteuils éloignés dans la lumière, et un seul cordon qui va de l'un à l'autre.
 * Deux cadrages de la même photo (large, et vertical pour téléphone). Le cordon est une image à part : il se déroule au défilement.
 * La place de chaque mot, à côté de son fauteuil, est dans theatre.css (.fils-mot).
 */
const MOTS = ['les cultures,', 'les disciplines', 'et les générations\u00a0?'];
const CADRES = [
  { nom: 'large', salle: '/theatre/salle-nuit.jpg', cordon: '/theatre/cordon.webp', width: 2810, height: 1180, sizes: '(max-width: 48rem) 1px, 92vw' },
  { nom: 'haut', salle: '/theatre/salle-nuit-mobile.jpg', cordon: '/theatre/cordon-mobile.webp', width: 1040, height: 1240, sizes: '(max-width: 48rem) 100vw, 1px' },
];

export default function Fils() {
  return (
    <section className="fils">
      <h2>
        <span className="fils-question">Quels fils invisibles nous unissent, à travers</span>
        <span className="fils-salle">
          {CADRES.map(({ nom, salle, cordon, width, height, sizes }) => (
            <span key={nom} className={`fils-cadre fils-${nom}`}>
              <Image src={salle} alt="" width={width} height={height} sizes={sizes} quality={88} />
              <Image src={cordon} alt="" width={width} height={height} sizes={sizes} quality={88} className="fils-cordon" />
            </span>
          ))}
          {MOTS.map((mot) => <span key={mot} className="fils-mot">{mot} </span>)}
        </span>
      </h2>
      <p>
        Nous sommes plus connectés que jamais, et pourtant plus isolés. TEDxIMT Paris réunit penseurs, ingénieurs,
        artistes et entrepreneurs autour de ce qui nous relie, et parfois nous divise.
      </p>
    </section>
  );
}
