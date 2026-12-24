/*
 * L'équipe affichée sur la page Équipe, pôle par pôle. Tout se change ici : une ligne par personne.
 * Sur ordinateur, les pôles se suivent par rangées de six (1 + 1 + 4, puis 3 + 3, puis 4) : garder ce compte en tête.
 * La photo est un portrait détouré (PNG à fond transparent) rangé dans public/equipe ; sans photo, une silhouette la remplace.
 */
export type Membre = { nom: string; ecole: string; role?: string; photo?: string };
export type Pole = { nom: string; membres: Membre[] };

export const POLES: Pole[] = [
  { nom: 'Direction', membres: [{ nom: 'Théo', ecole: 'IMT Atlantique', photo: 'theo-pereira.png' }] },
  { nom: 'Technique', membres: [{ nom: 'Clovis', ecole: 'IMT Atlantique', photo: 'clovis.png' }] },
  {
    nom: 'Conférenciers',
    membres: [
      { nom: 'Clarissa', role: 'Responsable', ecole: 'IMT Atlantique', photo: 'clarissa.png' },
      { nom: 'Théo Menoux', ecole: 'IMT Mines Alès', photo: 'theo-menoux.png' },
      { nom: 'Antoine Boissel', ecole: 'IMT Mines Alès', photo: 'antoine-boissel.png' },
      { nom: 'Eunice Mboutchouang', role: 'Recrutement', ecole: 'IMT Mines Albi', photo: 'eunice-mboutchouang.png' },
    ],
  },
  {
    nom: 'Partenariats',
    membres: [
      { nom: 'Charles Husson', role: 'Responsable', ecole: 'Télécom SudParis', photo: 'charles-husson.png' },
      { nom: 'Oscar Hu', ecole: 'Télécom Paris', photo: 'oscar-hu.png' },
      { nom: 'Nicolas De Oliveira-Neige', ecole: 'Mines Saint-Étienne', photo: 'nicolas-de-oliveira-neige.png' },
    ],
  },
  {
    nom: 'Logistique',
    membres: [
      { nom: 'Daner', role: 'Responsable', ecole: 'IMT Atlantique', photo: 'daner.png' },
      { nom: 'Arthur Melo Cavalcanti de Arruda', ecole: 'IMT Atlantique' },
      { nom: 'Konogan Godefroy', ecole: 'IMT Nord Europe', photo: 'konogan-godefroy.png' },
    ],
  },
  {
    nom: 'Communication',
    membres: [
      { nom: 'Tiago', role: 'Responsable', ecole: 'IMT Atlantique', photo: 'tiago.png' },
      { nom: 'Raphaël Le Corvic', ecole: 'IMT Atlantique', photo: 'raphael-le-corvic.png' },
      { nom: 'Thi Binh Minh Lê', ecole: 'IMT Atlantique', photo: 'thi-binh-minh-le.png' },
      { nom: 'Ichrak Abbadi', ecole: 'IMT Nord Europe', photo: 'ichrak-abbadi.png' },
    ],
  },
];
