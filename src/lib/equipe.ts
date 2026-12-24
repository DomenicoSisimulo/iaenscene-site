/*
 * L'équipe affichée sur la page Équipe, pôle par pôle. Tout se change ici : une ligne par personne.
 * Sur ordinateur, les pôles se suivent par rangées de six (1 + 1 + 4, puis 3 + 3, puis 4) : garder ce compte en tête.
 * La photo est un portrait détouré (PNG à fond transparent) rangé dans public/equipe ; sans photo, une silhouette la remplace.
 */
export type Membre = { nom: string; role: string; ecole: string; photo?: string };
export type Pole = { nom: string; membres: Membre[] };

export const POLES: Pole[] = [
  { nom: 'Direction', membres: [{ nom: 'Théo Pereira de Araujo', role: 'Directeur', ecole: 'IMT Atlantique', photo: 'theo-pereira.png' }] },
  { nom: 'Équipe technique', membres: [{ nom: 'Clovis Sfeir', role: 'Support technique', ecole: 'IMT Atlantique', photo: 'clovis.png' }] },
  {
    nom: 'Équipe intervenants',
    membres: [
      { nom: 'Clarissa', role: 'Responsable', ecole: 'IMT Atlantique', photo: 'clarissa.png' },
      { nom: 'Théo Menoux', role: 'Support', ecole: 'IMT Mines Alès', photo: 'theo-menoux.png' },
      { nom: 'Antoine Boissel', role: 'Support', ecole: 'IMT Mines Alès', photo: 'antoine-boissel.png' },
      { nom: 'Eunice Mboutchouang', role: 'Recrutement', ecole: 'IMT Mines Albi', photo: 'eunice-mboutchouang.png' },
    ],
  },
  {
    nom: 'Équipe partenariat',
    membres: [
      { nom: 'Charles Husson', role: 'Responsable', ecole: 'Télécom SudParis', photo: 'charles-husson.png' },
      { nom: 'Oscar Hu', role: 'Support', ecole: 'Télécom Paris', photo: 'oscar-hu.png' },
      { nom: 'Nicolas De Oliveira-Neige', role: 'Support', ecole: 'Mines Saint-Étienne', photo: 'nicolas-de-oliveira-neige.png' },
    ],
  },
  {
    nom: 'Équipe logistique',
    membres: [
      { nom: 'Daner Şerîfî', role: 'Responsable', ecole: 'IMT Atlantique', photo: 'daner.png' },
      { nom: 'Arthur Melo Cavalcanti de Arruda', role: 'Support', ecole: 'IMT Atlantique' },
      { nom: 'Konogan Godefroy', role: 'Support', ecole: 'IMT Nord Europe', photo: 'konogan-godefroy.png' },
    ],
  },
  {
    nom: 'Équipe communication',
    membres: [
      { nom: 'Tiago', role: 'Responsable', ecole: 'IMT Atlantique', photo: 'tiago.png' },
      { nom: 'Raphaël Le Corvic', role: 'Support', ecole: 'IMT Atlantique', photo: 'raphael-le-corvic.png' },
      { nom: 'Thi Binh Minh Lê', role: 'Support', ecole: 'IMT Atlantique', photo: 'thi-binh-minh-le.png' },
      { nom: 'Ichrak Abbadi', role: 'Support', ecole: 'IMT Nord Europe', photo: 'ichrak-abbadi.png' },
    ],
  },
];
