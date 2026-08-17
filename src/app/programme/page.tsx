import Link from 'next/link';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import { ArrowLeft, Clock, Calendar, MapPin, Coffee, Mic, Music, Briefcase } from 'lucide-react';
import { ScrollReveal, StaggerContainer, StaggerItem } from '@/components/MotionElements';
import { query } from '@/lib/db';
import type { ProgrammeSession } from '@/types/database';

export const revalidate = 60;

async function getSettings(): Promise<Record<string, string>> {
  try {
    const rows = await query<{ key: string; value: string }>(
      `SELECT key, value FROM site_settings WHERE key IN ('event_date_display', 'event_venue')`
    );
    return Object.fromEntries(rows.map(s => [s.key, s.value ?? '']));
  } catch { return {}; }
}

async function getSessions(): Promise<ProgrammeSession[]> {
  try {
    const rows = await query<ProgrammeSession>(
      `SELECT * FROM programme_sessions WHERE is_published = true ORDER BY display_order, time`
    );
    if (rows.length > 0) return rows;
  } catch { /* fall through */ }
  return [];
}

const slotAccent: Record<ProgrammeSession['type'], string> = {
  doors:    'border-white/10 bg-white/[0.025]',
  opening:  'border-[var(--ted-red)]/20 bg-[var(--ted-red)]/[0.04]',
  session:  'border-[var(--ted-red)]/25 bg-[var(--ted-red)]/[0.06]',
  break:    'border-white/10 bg-white/[0.025]',
  lunch:    'border-white/10 bg-white/[0.025]',
  closing:  'border-[var(--ted-red)]/20 bg-[var(--ted-red)]/[0.04]',
  cocktail: 'border-[var(--ted-red)]/25 bg-[var(--ted-red)]/[0.06]',
  forum:    'border-amber-500/20 bg-amber-500/[0.05]',
};

const slotIconBg: Record<ProgrammeSession['type'], string> = {
  doors:    'bg-white/5 text-white/40',
  opening:  'bg-[var(--ted-red)]/15 text-[var(--ted-red)]/80',
  session:  'bg-[var(--ted-red)]/20 text-[var(--ted-red)]',
  break:    'bg-white/5 text-white/40',
  lunch:    'bg-white/5 text-white/40',
  closing:  'bg-[var(--ted-red)]/15 text-[var(--ted-red)]/80',
  cocktail: 'bg-[var(--ted-red)]/20 text-[var(--ted-red)]',
  forum:    'bg-amber-500/15 text-amber-400',
};

function SlotIcon({ type }: { type: ProgrammeSession['type'] }) {
  if (type === 'session' || type === 'opening' || type === 'closing') return <Mic className="w-5 h-5" />;
  if (type === 'cocktail') return <Music className="w-5 h-5" />;
  if (type === 'lunch') return <MapPin className="w-5 h-5" />;
  if (type === 'forum') return <Briefcase className="w-5 h-5" />;
  return <Coffee className="w-5 h-5" />;
}

function SpeakerSlot({ index }: { index: number }) {
  return (
    <div className="flex items-center gap-3 mt-3 px-4 py-3" style={{ borderTop: '1px solid var(--border-subtle)' }}>
      <span className="w-1.5 h-1.5 rounded-full shrink-0" style={{ background: 'var(--ted-red)', opacity: 0.5 }} />
      <p className="text-sm italic" style={{ color: 'var(--grey-600)' }}>
        Conférencier {index + 1} — annonce à venir
      </p>
    </div>
  );
}

const SECTION_META: Record<string, { color: string; accent: string; icon: string }> = {
  'Forum Entreprise': { color: '#f59e0b', accent: 'rgba(245,158,11,0.15)', icon: '🏢' },
  'TEDx':             { color: 'var(--ted-red)', accent: 'rgba(230,43,30,0.15)',  icon: '🎤' },
};

export default async function ProgrammePage() {
  const [sessions, settings] = await Promise.all([getSessions(), getSettings()]);
  const dateDisplay = settings['event_date_display'] ?? '22 February 2027';
  const venue = settings['event_venue'] ?? 'Théâtre de Paris';

  // Group sessions by section, preserving natural order (Forum Entreprise first via display_order)
  const sectionOrder: string[] = [];
  const grouped: Record<string, ProgrammeSession[]> = {};
  for (const s of sessions) {
    const sec = s.section ?? 'TEDx';
    if (!grouped[sec]) { grouped[sec] = []; sectionOrder.push(sec); }
    grouped[sec].push(s);
  }

  return (
    <div className="min-h-screen relative overflow-hidden font-inter">
      <Navigation />

      <main className="relative z-10 max-w-4xl mx-auto px-6 pb-24 pt-28">
        <div className="text-center mb-12">
          <ScrollReveal>
            <p className="page-eyebrow mb-4">Programme</p>
          </ScrollReveal>
          <ScrollReveal delay={0.1}>
            <h1 className="font-display font-light mb-6" style={{ fontSize: 'clamp(3rem, 8vw, 6rem)', lineHeight: 0.93, letterSpacing: '-0.025em' }}>Programme</h1>
          </ScrollReveal>
          <ScrollReveal delay={0.2}>
            <p className="text-lg text-white/65 max-w-2xl mx-auto leading-relaxed">
              Une journée complète d&apos;idées et de rencontres à {venue}.
            </p>
          </ScrollReveal>
        </div>

        <ScrollReveal delay={0.25}>
          <div className="mb-14 px-5 py-4 flex items-start gap-4" style={{ borderLeft: '2px solid var(--ted-red)', background: 'var(--ted-red-muted)' }}>
            <p className="text-sm leading-relaxed" style={{ color: 'var(--grey-300)' }}>
              <span style={{ color: 'var(--off-white)', fontWeight: 500 }}>Programme complet révélé en janvier 2027.</span>
              {' '}Les noms des intervenants et titres des talks apparaîtront ici au fil des confirmations.
            </p>
          </div>
        </ScrollReveal>

        {sectionOrder.length > 0 && (
          <div className="relative mb-16">
            {/* Flou + overlay "bientôt" */}
            <div style={{ filter: 'blur(6px)', pointerEvents: 'none', userSelect: 'none' }} aria-hidden>
            <div className="space-y-16">
            {sectionOrder.map((section) => {
              const meta = SECTION_META[section] ?? { color: 'var(--ted-red)', accent: 'rgba(230,43,30,0.15)', icon: '•' };
              return (
                <div key={section}>
                  <div className="flex items-center gap-3 mb-6">
                    <span className="font-bold text-sm tracking-wide" style={{ color: meta.color }}>{meta.icon} {section}</span>
                  </div>
                  <div className="space-y-3">
                    {grouped[section].map((slot) => (
                      <div key={slot.id} className={`border rounded-lg p-4 flex gap-4 items-start ${slotAccent[slot.type]}`}>
                          <span className={`shrink-0 w-8 h-8 rounded-md flex items-center justify-center ${slotIconBg[slot.type]}`}>
                            <SlotIcon type={slot.type} />
                          </span>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-baseline gap-3 flex-wrap">
                              <span className="text-xs font-mono" style={{ color: 'var(--grey-500)' }}>{slot.time}</span>
                              <span className="font-medium text-white">{slot.title}</span>
                            </div>
                            {slot.description && <p className="text-sm mt-1" style={{ color: 'var(--grey-400)' }}>{slot.description}</p>}
                          </div>
                      </div>
                    ))}
                </div>
                </div>
              );
            })}
            </div>
            </div>
            {/* Overlay texte "bientôt" */}
            <div className="absolute inset-0 flex items-center justify-center" style={{ pointerEvents: 'none' }}>
              <div className="text-center px-6 py-4" style={{ background: 'rgba(0,0,0,0.5)', borderRadius: '8px', backdropFilter: 'blur(2px)' }}>
                <p className="text-xs font-semibold uppercase tracking-widest mb-1" style={{ color: 'var(--ted-red)' }}>À venir</p>
                <p className="text-white font-medium">Programme révélé en janvier 2027</p>
              </div>
            </div>
          </div>
        )}

        <ScrollReveal delay={0.15}>
          <div className="mt-14 text-center">
            <div className="nuclear-card rounded-3xl border border-[var(--ted-red)]/15 p-10 md:p-14 relative overflow-hidden">
              <div className="absolute -top-20 left-1/2 -translate-x-1/2 w-[80%] h-40 bg-[var(--ted-red)]/10 blur-3xl pointer-events-none" />
              <div className="relative">
                <div className="flex items-center justify-center gap-2 mb-4">
                  <Clock className="w-5 h-5 text-[var(--ted-red)]" />
                  <span className="text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-[var(--ted-red)]/80">Réservez votre place</span>
                </div>
                <h2 className="font-bold text-2xl md:text-4xl text-white mb-3 tracking-tight">S&apos;inscrire à l&apos;événement</h2>
                <p className="text-white/60 max-w-md mx-auto mb-8 leading-relaxed">Les places sont limitées. Inscrivez-vous dès maintenant pour le {dateDisplay}.</p>
                <Link href="/register" className="btn-primary inline-flex items-center gap-2">
                  S&apos;inscrire <ArrowLeft className="w-5 h-5 rotate-180" />
                </Link>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </main>

      <Footer />
    </div>
  );
}
