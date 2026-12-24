'use server';
import { Resend } from 'resend';

const resend = new Resend(process.env.RESEND_API_KEY);
const ADMIN = process.env.EMAIL_ADMIN ?? 'contact@union-eleves-imt.org';
const FROM = process.env.EMAIL_FROM ?? 'Journée IA & Innovation <noreply@tedximtparis.com>';

export async function notifyHackathon(email: string): Promise<void> {
  try {
    await resend.emails.send({
      from: FROM,
      to: ADMIN,
      subject: `[iaenscene.com/hackathon] Alerte inscription — ${email}`,
      html: `<p><strong>${email}</strong> souhaite être prévenu de l'ouverture des inscriptions au Hackathon IA (1er mars 2027, Théâtre de Paris).</p>`,
    });
  } catch (err) {
    console.error('notifyHackathon error:', err);
  }
}
