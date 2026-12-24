'use server';

import { Resend } from 'resend';

const resend = new Resend(process.env.RESEND_API_KEY);
const FROM = process.env.EMAIL_FROM ?? 'Journée IA & Innovation <noreply@tedximtparis.com>';
const ADMIN = process.env.EMAIL_ADMIN ?? 'contact@union-eleves-imt.org';

export interface ContactData {
  nom: string;
  entreprise: string;
  nombre: string;
  offre: string;
  message: string;
}

export async function sendContactEmail(data: ContactData): Promise<{ success: boolean; error?: string }> {
  try {
    await resend.emails.send({
      from: FROM,
      to: ADMIN,
      replyTo: undefined,
      subject: `[iaenscene.com] ${data.offre || 'Nouvelle demande'}`,
      html: `
        <div style="font-family:Inter,sans-serif;max-width:600px;margin:0 auto;background:#F6F1E9;padding:2rem;border-radius:4px;">
          <h2 style="font-family:Georgia,serif;color:#141110;margin:0 0 1.5rem;font-size:1.5rem;">
            Nouvelle demande — Journée de l'IA & Innovation
          </h2>
          <table style="width:100%;border-collapse:collapse;">
            <tr><td style="padding:0.5rem 0;color:#5A534A;font-size:0.875rem;width:9rem;">Nom</td><td style="padding:0.5rem 0;font-weight:600;color:#141110;">${data.nom}</td></tr>
            <tr><td style="padding:0.5rem 0;color:#5A534A;font-size:0.875rem;">Entreprise</td><td style="padding:0.5rem 0;font-weight:600;color:#141110;">${data.entreprise}</td></tr>
            ${data.nombre ? `<tr><td style="padding:0.5rem 0;color:#5A534A;font-size:0.875rem;">Personnes</td><td style="padding:0.5rem 0;color:#141110;">${data.nombre}</td></tr>` : ''}
            ${data.offre ? `<tr><td style="padding:0.5rem 0;color:#5A534A;font-size:0.875rem;">Format visé</td><td style="padding:0.5rem 0;color:#B8924A;font-weight:600;">${data.offre}</td></tr>` : ''}
            ${data.message ? `<tr><td style="padding:0.5rem 0;color:#5A534A;font-size:0.875rem;vertical-align:top;">Message</td><td style="padding:0.5rem 0;color:#141110;">${data.message}</td></tr>` : ''}
          </table>
          <hr style="border:none;border-top:1px solid rgba(20,17,16,0.1);margin:1.5rem 0;" />
          <p style="font-size:0.75rem;color:#A09888;margin:0;">iaenscene.com · 1er mars 2027 · Théâtre de Paris</p>
        </div>
      `,
    });
    return { success: true };
  } catch (err) {
    console.error('Email error:', err);
    return { success: false, error: 'Erreur lors de l\'envoi. Veuillez réessayer.' };
  }
}
