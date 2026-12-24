#!/usr/bin/env bash
# Met un site en ligne tout seul quand sa branche change sur GitHub (vérifié toutes les 5 minutes).
# Le même fichier sert aux deux sites : tedximtparis.com (branche main) et iaenscene.com (branche iaenscene).
# Une fois installé, tout ce qui arrive sur la branche passe en ligne sans autre validation.
#   Installer, une fois par site, dans son dossier : git pull && bash maj-auto.sh installer
#   Arrêter :                                        bash maj-auto.sh retirer
#   Voir ce qui s'est passé :                        cat maj-auto.log
set -euo pipefail
cd "$(dirname "$(readlink -f "$0")")"
MOI="$PWD/maj-auto.sh"
dit() { echo "$(date '+%d/%m %H:%M') $*"; }
# Code modifié à la main, sans compter les fichiers que les outils réécrivent tout seuls
modifs() { git status --porcelain -uno -- . ':!next-env.d.ts' ':!*.db' ':!*.rvf' ':!*.lock' ':!.claude-flow' ':!.ruvector' ':!.swarm'; }

autres() { crontab -l 2>/dev/null | grep -vF "$MOI" || true; }

main() {
  case "${1:-}" in
    installer)
      BRANCHE=$(git branch --show-current)
      case "$BRANCHE" in main|iaenscene) ;; *) echo "Mets-toi d'abord sur la branche du site (main ou iaenscene). Ici : ${BRANCHE:-aucune}"; exit 1 ;; esac
      [ -z "$(modifs)" ] || { echo "Du code est modifié ici et pas enregistré. Range-le d'abord :"; modifs; exit 1; }
      SITE=$(node -p "require('./ecosystem.config.js').apps[0].name")
      printf 'export PATH=%q\nBRANCHE=%q\nSITE=%q\n' "$PATH" "$BRANCHE" "$SITE" > .maj-auto.env   # cron ne connaît pas le chemin de node et pm2
      AUTRES=$(autres)                                       # les autres tâches du serveur restent en place
      printf '%s\n' ${AUTRES:+"$AUTRES"} "*/5 * * * * bash '$MOI' >> '$PWD/maj-auto.log' 2>&1" | crontab -
      echo "Installé pour $SITE, branche $BRANCHE. Première mise à jour maintenant."; bash "$MOI" forcer; exit 0 ;;
    retirer)
      AUTRES=$(autres); printf '%s\n' ${AUTRES:+"$AUTRES"} | crontab -
      echo "Mise à jour automatique arrêtée."; exit 0 ;;
  esac

  [ -f .maj-auto.env ] || { echo "Pas encore installé : bash maj-auto.sh installer"; exit 1; }
  . ./.maj-auto.env
  exec 9> .maj-auto.verrou; flock -n 9 || exit 0          # une seule mise à jour à la fois

  git fetch -q origin "$BRANCHE"
  AVANT=$(git rev-parse HEAD); APRES=$(git rev-parse FETCH_HEAD)
  if [ "${1:-}" != forcer ]; then
    [ "$AVANT" != "$APRES" ] || exit 0
    [ "$(cat .maj-auto.echec 2>/dev/null || true)" != "$APRES" ] || exit 0   # déjà essayé, sans succès
  fi
  # On ne touche à rien si quelqu'un travaille dans ce dossier
  [ "$(git branch --show-current)" = "$BRANCHE" ] || { dit "En attente : le dossier n'est pas sur la branche $BRANCHE."; exit 1; }
  [ -z "$(modifs)" ] || { dit "En attente : du code est modifié à la main dans ce dossier."; exit 1; }

  git checkout -q -- next-env.d.ts 2>/dev/null || true   # Next.js le réécrit à chaque construction
  git merge -q --ff-only FETCH_HEAD || { dit "Arrêt : ce dossier contient des commits absents de GitHub."; exit 1; }
  rm -rf .next.avant; [ ! -d .next ] || cp -r .next .next.avant
  if construit > .maj-auto.build 2>&1; then
    pm2 reload "$SITE" > /dev/null
    rm -rf .next.avant .maj-auto.echec
    dit "En ligne : $(git log -1 --format='%h %s')"
  else
    # Le site garde la version d'avant
    echo "$APRES" > .maj-auto.echec
    git reset -q --keep "$AVANT"; rm -rf .next; [ ! -d .next.avant ] || mv .next.avant .next
    dit "Échec de la construction de ${APRES:0:7}, version précédente gardée. Détail : .maj-auto.build"; exit 1
  fi
}
construit() {
  if [ ! -d node_modules ] || ! git diff --quiet "$AVANT" HEAD -- package.json package-lock.json; then
    if git ls-files --error-unmatch package-lock.json >/dev/null 2>&1; then npm ci --no-audit --no-fund; else npm install --no-audit --no-fund; fi
  fi
  npm run build
}
main "$@"; exit   # tout est lu avant de démarrer : le script peut se remplacer lui-même sans risque
