# Photos du site

Dans `public/theatre` :

- `scene-face.jpg`, `scene-rond.jpg`, `scene-cote.jpg` et `balcon-arche.jpg` : visuels de la scène fournis par Théo, générés par IA à partir du Théâtre de Paris (lettres TEDxIMT Paris et rond rouge ajoutés). Ce ne sont pas des photos de l'événement.
- `rideau.webp`, `velours.jpg`, `fauteuils.jpg`, `salle-nuit.jpg`, `salle-nuit-mobile.jpg` : recadrages d'une même photo de la grande salle, prise sur le site du Théâtre de Paris. `rideau.webp` est le rideau redressé de face, avec un motif qui se répète.
  `salle-nuit*.jpg` : la salle assombrie, avec trois fauteuils éclairés. `cordon*.webp` : le cordon qui les relie, dessiné pour le site.
  - Source : https://www.theatredeparis.com/app/uploads/sites/5/2025/06/F6A9145-Modifier-copie2.jpg
  - Autorisation d'usage à obtenir auprès du théâtre : evenements@theatredeparis.com

- `masques.webp` : les deux masques du programme, des masques neutres (ceux des écoles de théâtre, sans expression) reliés par un même ruban, sculptés et gravés pour le site.

`favicon.ico`, `favicon.png` et `apple-touch-icon.png` : le logo TEDxIMT Paris officiel sur trois lignes, pour tenir dans un carré. TED interdit « TEDx » ou le « x » seuls, et tout autre rouge que #EB0028.

Le site affiche les versions déjà réduites de `public/img`. Après avoir ajouté ou remplacé une photo, lancer `npm run images`, puis envoyer aussi `public/img` et `src/lib/tailles-images.json`.

Dans `public/theatre/ombres` : les silhouettes des loges et des trois tableaux du thème, en tracés vectoriels. Elles ne représentent personne : ce sont des poses dessinées pour le site à partir du modèle humain de MakeHuman (licence CC0, libre de droits).

Dans `public/equipe` : les portraits détourés (PNG à fond transparent). La liste de l'équipe, avec le nom de chaque fichier, est dans `src/lib/equipe.ts`.

`src/app/opengraph-image.jpg` est l'image qui s'affiche quand on partage le lien.
