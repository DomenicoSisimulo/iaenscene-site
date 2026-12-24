'use client';

import { useEffect, useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import DateFr from '@/components/DateFr';
import { EVENEMENT } from '@/lib/evenement';

/*
 * L'accueil commence rideau fermé. En descendant, les deux pans s'écartent et
 * découvrent la scène du Théâtre de Paris. Le script ne fait qu'écrire --o
 * (0 = fermé, 1 = ouvert) ; tout le mouvement est décrit dans theatre.css.
 */
export default function LeverDeRideau({ date, lieu }: { date: string; lieu: string }) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let image = 0;
    const mesurer = () => {
      image = 0;
      const course = el.offsetHeight - window.innerHeight;
      const o = course > 0 ? Math.min(1, Math.max(0, -el.getBoundingClientRect().top / course)) : 0;
      el.style.setProperty('--o', o.toFixed(4));
      el.dataset.ouvert = o === 1 ? 'fini' : o > 0.4 ? 'oui' : 'non';
    };
    const demander = () => { if (!image) image = requestAnimationFrame(mesurer); };
    mesurer();
    window.addEventListener('scroll', demander, { passive: true });
    window.addEventListener('resize', demander);
    return () => {
      window.removeEventListener('scroll', demander);
      window.removeEventListener('resize', demander);
      cancelAnimationFrame(image);
    };
  }, []);

  const descendre = () => {
    const el = ref.current;
    if (!el) return;
    // Rideau animé : on va jusqu'à son ouverture complète. Mouvement réduit : directement à la suite de la page.
    const course = el.offsetHeight - window.innerHeight;
    const arrivee = course > 0 ? course : el.offsetHeight;
    window.scrollTo({ top: el.offsetTop + arrivee, behavior: course > 0 ? 'smooth' : 'auto' });
  };

  return (
    <section className="lever" ref={ref}>
      <div className="lever-cadre">
        <Image
          src="/theatre/scene-face.jpg"
          alt="La scène du Théâtre de Paris, rideau ouvert, avec les lettres TEDxIMT Paris et le rond rouge."
          fill
          quality={88}
          sizes="(max-aspect-ratio: 3/2) 150vh, 100vw"
          className="lever-scene"
        />
        <div className="lever-noir" aria-hidden />
        <div className="rideau rideau-g" aria-hidden />
        <div className="rideau rideau-d" aria-hidden />
        <div className="lever-titre">
          <h1>
            What <br />Connects <br />Us
          </h1>
          <p>
            {EVENEMENT.jour} <DateFr>{date}</DateFr>, {EVENEMENT.horaires}
            <br />
            {lieu}
          </p>
          <div className="actions">
            <Link href="/register" className="bouton bouton-ivoire">Réserver ma place</Link>
            <Link href="/programme" className="lien">Voir le programme</Link>
          </div>
        </div>
        <button type="button" className="lever-descendre" onClick={descendre}>
          <span>Faites défiler vers le bas pour découvrir la soirée</span>
          <svg viewBox="0 0 28 16" aria-hidden><path d="M2 2l12 12L26 2" /></svg>
        </button>
      </div>
    </section>
  );
}
