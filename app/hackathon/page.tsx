import type { Metadata } from 'next';
import Link from 'next/link';
import EmailForm from './EmailForm';

export const metadata: Metadata = {
  title: 'Hackathon IA — Journée de l\'IA et de l\'innovation · 1er mars 2027',
  description: 'Rejoins le hackathon IA du 1er mars 2027 au Théâtre de Paris. Prototyper en équipe, pitcher devant un jury d\'experts, et te faire repérer par Orange pour son Graduate Program.',
};

export default function HackathonPage() {
  return (
    <>
      {/* NAV simple */}
      <nav style={{ position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100, background: 'rgba(246,241,233,0.97)', backdropFilter: 'blur(8px)', borderBottom: '1px solid rgba(20,17,16,0.1)', padding: '0.875rem 0' }}>
        <div style={{ maxWidth: '1080px', margin: '0 auto', padding: '0 2.5rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <Link href="/" style={{ fontFamily: "'Playfair Display', Georgia, serif", fontWeight: 700, fontSize: '0.9rem', color: '#141110', textDecoration: 'none' }}>
            Journée de l&rsquo;IA et de l&rsquo;innovation
          </Link>
          <Link href="/#contact" style={{ background: '#141110', color: '#F6F1E9', padding: '0.5rem 1.125rem', fontSize: '0.8125rem', fontWeight: 600, textDecoration: 'none', display: 'inline-flex', alignItems: 'center' }}>
            Participer
          </Link>
        </div>
      </nav>

      <main style={{ background: '#F6F1E9', color: '#141110', fontFamily: 'Inter, system-ui, sans-serif', paddingTop: '5rem' }}>

        {/* HERO */}
        <section style={{ background: '#141110', padding: 'clamp(5rem, 10vw, 9rem) 0 clamp(4rem, 8vw, 7rem)', position: 'relative', overflow: 'hidden' }}>
          <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse at 20% 50%, rgba(184,146,74,0.08) 0%, transparent 60%)' }} />
          <div style={{ maxWidth: '1080px', margin: '0 auto', padding: '0 2.5rem', position: 'relative', zIndex: 1 }}>
            <p style={{ fontSize: '0.6875rem', fontWeight: 700, letterSpacing: '0.18em', textTransform: 'uppercase', color: '#B8924A', marginBottom: '1.5rem', fontFamily: 'Inter, sans-serif' }}>
              Lundi 1er mars 2027 &nbsp;·&nbsp; Théâtre de Paris &nbsp;·&nbsp; Ouvert aux élèves ingénieurs
            </p>
            <h1 style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: 'clamp(3rem, 9vw, 7rem)', fontWeight: 700, letterSpacing: '-0.03em', lineHeight: 0.92, color: '#F6F1E9', marginBottom: '2rem' }}>
              Hackathon<br />
              <em style={{ fontStyle: 'normal', color: '#B8924A' }}>IA</em>
            </h1>
            <p style={{ fontSize: 'clamp(1rem, 1.5vw, 1.125rem)', color: 'rgba(246,241,233,0.72)', maxWidth: '44ch', lineHeight: 1.65, marginBottom: '2.5rem' }}>
              Prototyper une solution IA en une matinée, pitcher devant un jury d&rsquo;experts, et te faire repérer par Orange pour son Graduate Program.
            </p>
            <a href="#inscription" style={{ background: '#B8924A', border: '2px solid #B8924A', color: '#141110', padding: '0.875rem 2rem', fontSize: '0.9375rem', fontWeight: 700, textDecoration: 'none', display: 'inline-flex', alignItems: 'center', letterSpacing: '0.02em' }}>
              Je veux participer
            </a>
          </div>
        </section>

        {/* CE QUE TU GAGNES */}
        <section style={{ padding: 'clamp(4rem, 7vw, 6rem) 0', background: '#fff' }}>
          <div style={{ maxWidth: '1080px', margin: '0 auto', padding: '0 2.5rem' }}>
            <p style={{ fontSize: '0.6875rem', fontWeight: 700, letterSpacing: '0.16em', textTransform: 'uppercase', color: '#B8924A', marginBottom: '1rem' }}>
              Ce que tu gagnes
            </p>
            <h2 style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: 'clamp(1.75rem, 4vw, 2.75rem)', letterSpacing: '-0.025em', marginBottom: '3.5rem' }}>
              Bien plus qu&rsquo;un hackathon
            </h2>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '2rem' }}>
              {[
                {
                  num: '01',
                  title: 'Pitcher sur grande scène',
                  desc: 'Les meilleures équipes présentent leur prototype devant 1 100 participants et un jury composé d\'experts IA des entreprises présentes.',
                },
                {
                  num: '02',
                  title: 'Se faire repérer par Orange',
                  desc: 'Orange est présent tout au long de la journée pour identifier les meilleurs talents IA pour son Graduate Program. Pas d\'entretien formel — juste ton travail.',
                },
                {
                  num: '03',
                  title: 'Accéder à l\'écosystème',
                  desc: 'Rencontrer des experts, des décideurs et d\'autres élèves de sept écoles du réseau des Mines et des Télécoms et d\'IP Paris.',
                },
              ].map(({ num, title, desc }) => (
                <div key={num} style={{ borderTop: '2px solid #B8924A', paddingTop: '1.5rem' }}>
                  <p style={{ fontSize: '0.625rem', fontWeight: 700, letterSpacing: '0.2em', color: '#B8924A', marginBottom: '0.75rem' }}>{num}</p>
                  <h3 style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: '1.1875rem', marginBottom: '0.75rem' }}>{title}</h3>
                  <p style={{ fontSize: '0.9rem', color: '#5A534A', lineHeight: 1.65 }}>{desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ORANGE GRADUATE PROGRAM */}
        <section style={{ padding: 'clamp(4rem, 7vw, 6rem) 0', background: '#F6F1E9' }}>
          <div style={{ maxWidth: '1080px', margin: '0 auto', padding: '0 2.5rem' }}>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '4rem', alignItems: 'center' }}>
              <div>
                <p style={{ fontSize: '0.6875rem', fontWeight: 700, letterSpacing: '0.16em', textTransform: 'uppercase', color: '#B8924A', marginBottom: '1rem' }}>
                  Partenaire du hackathon
                </p>
                <h2 style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: 'clamp(1.75rem, 4vw, 2.5rem)', letterSpacing: '-0.025em', marginBottom: '1.5rem', lineHeight: 1.1 }}>
                  Orange cherche ses futurs talents IA
                </h2>
                <p style={{ fontSize: '0.9375rem', color: '#5A534A', lineHeight: 1.7, marginBottom: '1.25rem' }}>
                  Orange est là pour détecter les meilleurs profils IA directement pendant le hackathon. Pas de CV, pas d&rsquo;entretien formel — ton prototype et ta façon de travailler parlent pour toi.
                </p>
                <p style={{ fontSize: '0.9375rem', color: '#5A534A', lineHeight: 1.7 }}>
                  Les talents repérés pourront être contactés pour le <strong style={{ color: '#141110' }}>Graduate Program d&rsquo;Orange</strong>, une voie d&rsquo;entrée directe dans les équipes innovation et IA du groupe.
                </p>
              </div>
              <div style={{ background: '#fff', padding: '2.5rem', borderLeft: '3px solid #FF7900' }}>
                <p style={{ fontSize: '0.625rem', fontWeight: 700, letterSpacing: '0.2em', textTransform: 'uppercase', color: '#FF7900', marginBottom: '1rem' }}>
                  Pourquoi Orange est là
                </p>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                  {[
                    'Identifier des talents IA en situation réelle, pas sur un écran de recrutement',
                    'Co-animer la Table Ronde sur grande scène avec Didier Gaultier (Head of Innovation & AI)',
                    'Proposer des opportunités concrètes aux meilleurs profils : Graduate Program, stages, alternances',
                  ].map((item, i) => (
                    <div key={i} style={{ display: 'flex', gap: '0.75rem', alignItems: 'flex-start' }}>
                      <span style={{ color: '#FF7900', flexShrink: 0, fontWeight: 700, fontSize: '0.75rem', marginTop: '0.1rem' }}>{String(i + 1).padStart(2, '0')}</span>
                      <p style={{ fontSize: '0.9rem', color: '#5A534A', lineHeight: 1.6 }}>{item}</p>
                    </div>
                  ))}
                </div>
                <div style={{ marginTop: '2rem', paddingTop: '1.5rem', borderTop: '1px solid rgba(20,17,16,0.08)' }}>
                  <p style={{ fontSize: '0.8rem', color: '#A09888' }}>
                    Didier Gaultier, Head of Innovation & AI, Orange — présent toute la journée.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* FORMAT */}
        <section style={{ padding: 'clamp(4rem, 7vw, 6rem) 0', background: '#fff' }}>
          <div style={{ maxWidth: '1080px', margin: '0 auto', padding: '0 2.5rem' }}>
            <p style={{ fontSize: '0.6875rem', fontWeight: 700, letterSpacing: '0.16em', textTransform: 'uppercase', color: '#B8924A', marginBottom: '1rem' }}>
              Le déroulé
            </p>
            <h2 style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: 'clamp(1.75rem, 4vw, 2.5rem)', letterSpacing: '-0.025em', marginBottom: '3rem' }}>
              Une journée en trois temps
            </h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 0 }}>
              {[
                { time: '9h30 — 13h00', title: 'Prototypage', desc: 'Équipes de 3 à 5. Tu choisis ton équipe ou tu rejoins une équipe déjà constituée. Un défi IA à résoudre, un prototype à construire en 3h30. Experts techniques disponibles en option.' },
                { time: '14h00 — 15h00', title: 'Coaching pitch', desc: 'Les experts d\'Orange et des autres entreprises challengent les équipes finalistes : structure, impact, clarté du propos. Un moment clé pour être prêt pour la scène.' },
                { time: '17h00 — 18h30', title: 'Finale sur grande scène', desc: 'Les meilleures équipes pitchent devant la salle entière. Délibération du jury, démonstrations, remise des prix. C\'est là que les recruteurs regardent.' },
              ].map(({ time, title, desc }, i) => (
                <div key={i} style={{ display: 'grid', gridTemplateColumns: '10rem 1fr', gap: '2rem', padding: '1.5rem 0', borderTop: '1px solid rgba(20,17,16,0.08)', alignItems: 'start' }}>
                  <div>
                    <p style={{ fontSize: '0.8rem', color: '#B8924A', fontWeight: 600 }}>{time}</p>
                  </div>
                  <div>
                    <p style={{ fontFamily: "'Playfair Display', Georgia, serif", fontWeight: 700, fontSize: '1.0625rem', marginBottom: '0.5rem' }}>{title}</p>
                    <p style={{ fontSize: '0.9rem', color: '#5A534A', lineHeight: 1.65 }}>{desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* QUI PEUT PARTICIPER */}
        <section style={{ padding: 'clamp(4rem, 7vw, 6rem) 0', background: '#F6F1E9' }}>
          <div style={{ maxWidth: '1080px', margin: '0 auto', padding: '0 2.5rem' }}>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '4rem', alignItems: 'start' }}>
              <div>
                <p style={{ fontSize: '0.6875rem', fontWeight: 700, letterSpacing: '0.16em', textTransform: 'uppercase', color: '#B8924A', marginBottom: '1rem' }}>
                  Pour qui
                </p>
                <h2 style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: 'clamp(1.75rem, 4vw, 2.5rem)', letterSpacing: '-0.025em', marginBottom: '1.5rem' }}>
                  Élèves ingénieurs, le hackathon est pour toi
                </h2>
                <p style={{ fontSize: '0.9375rem', color: '#5A534A', lineHeight: 1.7 }}>
                  Tu es étudiant dans une école du réseau des Mines et des Télécoms ou d&rsquo;IP Paris, en cycle ingénieur ou master. Tu n&rsquo;as pas besoin d&rsquo;être expert IA — tu as besoin d&rsquo;un vrai problème à résoudre et d&rsquo;une équipe pour le faire.
                </p>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                {[
                  ['Écoles', 'IMT Atlantique, Télécom Paris, Télécom SudParis, Mines Saint-Étienne, IMT Mines Alès, IMT Mines Albi, IMT Nord Europe, et les écoles d\'IP Paris'],
                  ['Niveau', 'Bac+3 à Bac+5 (3A, 4A, 5A ingénieur, master)'],
                  ['Équipes', '3 à 5 personnes — tu peux venir seul et rejoindre une équipe sur place'],
                  ['Prérequis', 'Aucun niveau IA imposé. Curiosité et envie de construire quelque chose en une journée'],
                ].map(([label, val]) => (
                  <div key={label} style={{ display: 'flex', gap: '1.5rem', fontSize: '0.9rem', borderTop: '1px solid rgba(20,17,16,0.08)', paddingTop: '1rem' }}>
                    <span style={{ color: '#B8924A', minWidth: '5.5rem', fontWeight: 600, flexShrink: 0 }}>{label}</span>
                    <span style={{ color: '#5A534A' }}>{val}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* CTA INSCRIPTION */}
        <section id="inscription" style={{ padding: 'clamp(4rem, 7vw, 6rem) 0', background: '#141110' }}>
          <div style={{ maxWidth: '640px', margin: '0 auto', padding: '0 2.5rem', textAlign: 'center' }}>
            <p style={{ fontSize: '0.6875rem', fontWeight: 700, letterSpacing: '0.16em', textTransform: 'uppercase', color: '#B8924A', marginBottom: '1.5rem' }}>
              Rejoindre le hackathon
            </p>
            <h2 style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: 'clamp(1.75rem, 4vw, 2.5rem)', letterSpacing: '-0.025em', color: '#F6F1E9', marginBottom: '1rem', lineHeight: 1.1 }}>
              Les inscriptions ouvrent en janvier 2027
            </h2>
            <p style={{ fontSize: '0.9375rem', color: 'rgba(246,241,233,0.6)', lineHeight: 1.65, marginBottom: '2.5rem' }}>
              Laisse ton adresse email pour être parmi les premiers informés de l&rsquo;ouverture des inscriptions et du défi IA de cette édition.
            </p>
            <EmailForm />
            <p style={{ fontSize: '0.75rem', color: 'rgba(246,241,233,0.3)', marginTop: '1rem' }}>
              Aucun spam. Juste l&rsquo;ouverture des inscriptions et le défi IA.
            </p>
          </div>
        </section>

      </main>

      {/* FOOTER minimal */}
      <footer style={{ background: '#0a0a0a', color: 'rgba(246,241,233,0.4)', padding: '1.5rem 0', fontFamily: 'Inter, sans-serif', fontSize: '0.8125rem' }}>
        <div style={{ maxWidth: '1080px', margin: '0 auto', padding: '0 2.5rem', display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.75rem', alignItems: 'center' }}>
          <Link href="/" style={{ color: 'inherit', textDecoration: 'none' }}>← Journée de l&rsquo;IA et de l&rsquo;innovation</Link>
          <span>Union des élèves de l&rsquo;IMT · Association loi 1901</span>
        </div>
      </footer>
    </>
  );
}
