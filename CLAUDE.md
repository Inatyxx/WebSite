# Portfolio (inatyxx.com)

Site statique FR / EN : HTML, CSS et JavaScript, sans framework, sans build, sans dépendance. Structure détaillée dans `README.md`.

## Commandes

- Dev : `python3 -m http.server 8000`
- Vérification rapide : `node --check i18n.js`
- Déploiement : push sur `main` (GitHub Pages). Il n'y a pas de suite de tests, donc vérifier dans un navigateur avant de pousser.

## Avant de pousser

- Les 3 pages en FR et en EN, à 320, 390, 768 et 1440 px : pas de débordement horizontal, pas d'erreur en console, pas de texte vide.
- Sur `projects.html`, chaque carte s'ouvre au clic et reprend sa place à la fermeture.
- Chaque clé `data-i18n` du HTML existe dans `i18n.js`, et aucune clé n'est inutilisée.

## Règles du projet

- Hébergement : GitHub Pages, on ne le change pas. Ne pas toucher à `CNAME`.
- Tout texte visible passe par `i18n.js`, avec `fr` et `en` ensemble. Le titre et les métas des pages restent en français dans le HTML.
- Ne rien inventer sur le parcours, les missions, les chiffres ou les niveaux. Demander à Antoine.
- Une compétence n'est ajoutée qu'avec son accord et le niveau qu'il donne.
- Textes simples et directs : pas de tournures « X, pas Y », pas d'énumérations par trois, peu de tirets. Un seul titre par section.
- Pas d'adresse postale sur le site ni dans les CV publiés : la ville suffit.
- Ne pas remettre `overflow-x: hidden` sur `body` : corriger l'élément qui déborde.
- Vidéos : 1080p maximum et quelques Mo, commande dans `README.md`.
- Code, commentaires et commits en français.

## Jalon en cours

Aucun. Dernier terminé : nettoyage général, ajout de Tapis, parcours et CV à jour (décembre 2026).
