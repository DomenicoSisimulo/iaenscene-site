'use server';

import { createClient } from '@/lib/supabase/server';
import { newsletterSchema } from '@/lib/validations';
import { rateLimit } from '@/lib/rate-limit';
import { getClientIp } from '@/lib/get-ip';
import { resend, FROM, ADMIN_EMAIL } from '@/lib/email/client';

type Result = { success: true } | { success: false; error: string };

export async function subscribeNewsletter(email: string): Promise<Result> {
  try {
    const ip = await getClientIp();

    if (!rateLimit(`newsletter:${ip}`, 3, 300_000).success) {
      return { success: false, error: 'Trop d’essais à la suite. Réessayez plus tard.' };
    }

    const parsed = newsletterSchema.safeParse({ email });
    if (!parsed.success) {
      return { success: false, error: parsed.error.issues[0].message };
    }

    const supabase = await createClient();
    const { error } = await supabase.from('newsletter_subscribers').insert({
      email: parsed.data.email,
      ip_address: ip !== 'unknown' ? ip : null,
    });

    // Unique constraint means duplicate email → treat as success (silent dedup)
    if (error && error.code !== '23505') {
      console.error('newsletter insert error:', error.message);
      return { success: false, error: 'L’inscription n’est pas passée. Réessayez.' };
    }

    // Notification admin
    resend.emails.send({
      from: FROM,
      to: ADMIN_EMAIL,
      subject: `[tedximtparis.com] Nouvelle inscription newsletter`,
      html: `<p><strong>${parsed.data.email}</strong> vient de s'inscrire à la newsletter TEDxIMT Paris.</p>`,
    }).catch(() => {});

    return { success: true };
  } catch (err) {
    console.error('subscribeNewsletter error:', err);
    return { success: false, error: 'Un problème est survenu. Réessayez dans un instant.' };
  }
}
