// Informations de la soirée, écrites une seule fois et reprises par toutes les pages.
export const EVENEMENT = {
  nom: 'TEDxIMT Paris',
  theme: 'What Connects Us',
  jour: 'Lundi',
  date: '1er mars 2027',
  horaires: 'de 19\u00a0h à 22\u00a0h',
  lieu: 'Théâtre de Paris',
  adresse: '15 rue Blanche, 75009 Paris',
  talks: 8, // dont un en duo
  email: 'contact@tedximtparis.com',
} as const;
