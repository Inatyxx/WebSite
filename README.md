# Portfolio d'Antoine Boutarin

Site perso, en ligne sur [inatyxx.com](https://inatyxx.com). HTML, CSS et JavaScript sans framework ni étape de build, en français et en anglais.

## Structure

| Chemin | Rôle |
| --- | --- |
| `index.html` | Accueil : présentation, expérience, formation, compétences |
| `projects.html` | Projets personnels et projets de cursus, avec l'agrandissement des cartes au clic |
| `contact.html` | Coordonnées, liens et téléchargement du CV |
| `i18n.js` | Tous les textes FR / EN et le changement de langue |
| `style.css` | Styles des trois pages |
| `Img/` | Images, vidéos des projets et CV en PDF (FR et EN) |
| `favicon.svg` | Icône de l'onglet |
| `CNAME` | Domaine personnalisé lu par GitHub Pages |
| `_config.yml` | Empêche GitHub Pages de publier les fichiers de documentation |

## Hébergement

- GitHub Pages, depuis la branche `main`. Chaque push sur `main` met le site en ligne.
- Domaine `inatyxx.com`, géré chez Cloudflare.
- Aucun secret à définir, aucune base de données.

## Lancer en local

```bash
python3 -m http.server 8000
```

Puis ouvrir <http://localhost:8000>. Il faut passer par un serveur : le lien vers l'accueil pointe sur `/` et ne marche pas en ouvrant les fichiers directement.

## Modifier le contenu

- **Un texte** : dans `i18n.js`, en changeant toujours `fr` et `en`. Les balises HTML portent seulement la clé (`data-i18n="..."`).
- **Un projet** : copier une carte dans `projects.html`, puis ajouter ses clés `project.N.*` dans `i18n.js`.
- **Le CV** : l'exporter depuis Canva et remplacer les deux PDF dans `Img/` en gardant les mêmes noms.
- **Une vidéo** : MP4 en H.264, 1080p maximum. Pour la compresser :

```bash
ffmpeg -i source.mp4 -vf "scale='min(1920,iw)':-2" -c:v libx264 -crf 24 -pix_fmt yuv420p -c:a aac -b:a 128k -movflags +faststart Img/projet.mp4
```
