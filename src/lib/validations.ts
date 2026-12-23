import { z } from 'zod';

export const contactSchema = z.object({
  name:     z.string().min(2, 'Indiquez votre nom complet.').max(100),
  email:    z.string().email('Cette adresse e-mail n’est pas valide.'),
  subject:  z.string().min(3, 'Précisez l’objet de votre message.').max(200),
  message:  z.string().min(10, 'Votre message est trop court.').max(5000),
  interest: z.string().max(50).optional(),
});

export const registrationSchema = z.object({
  name:        z.string().min(2, 'Indiquez votre nom complet.').max(100),
  email:       z.string().email('Cette adresse e-mail n’est pas valide.'),
  institution: z.string().max(200).optional(),
  role:        z.string().max(200).optional(),
  motivation:  z.string().max(1000).optional(),
});

export const newsletterSchema = z.object({
  email: z.string().email('Cette adresse e-mail n’est pas valide.'),
});

const urlOrEmpty = z.string().refine(
  v => v === '' || /^https?:\/\/.+/.test(v),
  { message: 'Must be a valid URL or empty' }
).optional();

export const speakerSchema = z.object({
  name:          z.string().min(2).max(100),
  title:         z.string().min(2).max(200),
  bio:           z.string().max(2000).optional(),
  image_url:     urlOrEmpty,
  theme:         z.string().max(100).optional(),
  display_order: z.number().int().min(0).default(0),
  is_published:  z.boolean().default(false),
});

export const partnerSchema = z.object({
  name:          z.string().min(2).max(100),
  logo_url:      urlOrEmpty,
  website_url:   urlOrEmpty,
  tier:          z.enum(['gold', 'silver', 'bronze', 'institutional']),
  display_order: z.number().int().min(0).default(0),
  is_published:  z.boolean().default(true),
});

export const teamMemberSchema = z.object({
  name:          z.string().min(2).max(100),
  role:          z.string().min(2).max(200),
  school:        z.string().max(100).optional(),
  pole:          z.string().max(100).optional(),
  image_url:     urlOrEmpty,
  linkedin_url:  urlOrEmpty,
  display_order: z.number().int().min(0).default(0),
  is_published:  z.boolean().default(true),
});
