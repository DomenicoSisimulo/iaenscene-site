/*
 * L'équipe affichée sur la page Équipe. Tout se change ici : une ligne par personne, dans l'ordre d'affichage.
 * La photo est un portrait détouré (PNG à fond transparent) rangé dans public/equipe ; sans photo, une silhouette la remplace.
 */
export type Membre = { nom: string; role: string; ecole: string; photo?: string };

export const EQUIPE: Membre[] = [
  { nom: 'Théo', role: 'Direction', ecole: 'IMT Atlantique', photo: 'theo-pereira.png' },
  { nom: 'Clarissa', role: 'Responsable conférenciers', ecole: 'IMT Atlantique', photo: 'clarissa.png' },
  { nom: 'Théo Menoux', role: 'Conférenciers', ecole: 'IMT Mines Alès', photo: 'theo-menoux.png' },
  { nom: 'Antoine Boissel', role: 'Conférenciers', ecole: 'IMT Mines Alès' },
  { nom: 'Eunice Mboutchouang', role: 'Recrutement', ecole: 'IMT Mines Albi', photo: 'eunice-mboutchouang.png' },
  { nom: 'Clovis', role: 'Responsable technique', ecole: 'IMT Atlantique', photo: 'clovis.png' },
  { nom: 'Tiago', role: 'Responsable communication', ecole: 'IMT Atlantique', photo: 'tiago.png' },
  { nom: 'Raphael', role: 'Communication', ecole: 'IMT Atlantique' },
  { nom: 'Thi Binh Minh Lê', role: 'Communication', ecole: 'IMT Atlantique', photo: 'thi-binh-minh-le.png' },
  { nom: 'Ichrak Abbadi', role: 'Communication', ecole: 'IMT Nord Europe', photo: 'ichrak-abbadi.png' },
  { nom: 'Charles Husson', role: 'Responsable partenariats', ecole: 'Télécom SudParis', photo: 'charles-husson.png' },
  { nom: 'Oscar Hu', role: 'Partenariats', ecole: 'Télécom Paris', photo: 'oscar-hu.png' },
  { nom: 'Théophile Trillat', role: 'Partenariats', ecole: 'IMT Atlantique' },
  { nom: 'Nicolas De Oliveira-Neige', role: 'Partenariats', ecole: 'Mines Saint-Étienne', photo: 'nicolas-de-oliveira-neige.png' },
  { nom: 'Daner', role: 'Responsable logistique', ecole: 'IMT Atlantique', photo: 'daner.png' },
  { nom: 'Arthur Melo Cavalcanti de Arruda', role: 'Logistique', ecole: 'IMT Atlantique' },
  { nom: 'Konogan Godefroy', role: 'Logistique', ecole: 'IMT Nord Europe', photo: 'konogan-godefroy.png' },
];
