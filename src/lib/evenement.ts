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
  email: 'tedx.imt2026@gmail.com',
} as const;

/** « What is TEDx? » : TED demande ce texte sur la page d'accueil. Il est repris sur la page À propos. */
export const TEDX =
  'Dans l’esprit des idées qui méritent d’être partagées, TEDxIMT Paris est un événement TEDx organisé de manière indépendante. Lors de cet événement, des intervenants partageront des idées qui vous inspireront, vous feront réfléchir et vous connecteront à une communauté d’esprits curieux.';
