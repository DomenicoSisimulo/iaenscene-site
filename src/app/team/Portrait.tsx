import Image from 'next/image';

/* Le X rouge de TEDx et, devant lui, le portrait détouré. Sans photo : une silhouette à contre-jour. */
export default function Portrait({ photo, nom }: { photo?: string; nom: string }) {
  return (
    <div className="portrait">
      {photo ? (
        <Image src={`/equipe/${photo}`} alt={nom} width={640} height={640} sizes="(max-width: 48rem) 33vw, 12rem" quality={88} />
      ) : (
        <svg viewBox="0 0 184 184" aria-hidden>
          <path d="M92 38c-20 0-33 16-33 37 0 16 7 30 17 37v13c-26 5-50 17-58 59h148c-8-42-32-54-58-59v-13c10-7 17-21 17-37 0-21-13-37-33-37z" />
        </svg>
      )}
    </div>
  );
}
