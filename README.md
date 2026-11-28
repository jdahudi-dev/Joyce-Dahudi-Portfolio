# Site de Joyce Dahudi et d’EMITECH

Site statique compatible GitHub Pages. **Le contenu se modifie dans `content.js`, jamais dans `index.html`.**

## Organisation
```
index.html   structure des pages (à ne pas modifier)
content.js   TOUT le contenu : textes, dates, liens, photos, vidéos, projets
render.js    construit les pages à partir de content.js (à ne pas modifier)
script.js    menu mobile et courbes animées
style.css    design (couleurs en haut du fichier)
assets/logos, assets/images, assets/videos, assets/documents
```

## Remplacer ou ajouter un média
**Logo, portrait** : sur GitHub, ouvrez le dossier `assets/images/` (ou créez-le avec **Add file → Create new file** et un nom comme `assets/images/.gitkeep`). Cliquez sur **Add file → Upload files**, déposez votre photo, puis **Commit changes**. Ensuite, dans `content.js`, renseignez `portrait: "assets/images/nom-de-la-photo.jpg"`. Pour le logo EMITECH, renseignez `logoEmitech: "assets/images/logo-emitech.png"`. Tant que le champ est vide, un emplacement de remplacement s’affiche.

**Nouvelle photo** : téléversez d’abord le fichier dans `assets/images/` via **Add file → Upload files**. Puis dans `content.js`, ajoutez une entrée dans `photos`, par exemple `{ categorie: "Stage SNEL", src: "assets/images/stage-snel.jpg", legende: "Activité de terrain" }`. Un clic sur la photo l’agrandit. Utilisez des noms simples sans espaces ni accents.

**Nouvelle vidéo** : pour un MP4, téléversez le fichier dans `assets/videos/` via **Add file → Upload files**, puis ajoutez une ligne dans `videos` et renseignez `src: "assets/videos/ma-video.mp4"`. Pour une vidéo lourde, privilégiez YouTube en mode « non répertoriée » et collez le lien dans `src`.
- Lien YouTube (recommandé pour les vidéos lourdes) : mettez la vidéo en « non répertoriée » sur YouTube et collez son lien. La miniature est automatique.
- Fichier MP4 : placez-le dans `assets/videos/` (idéalement moins de 25 Mo) et écrivez `src: "assets/videos/demo.mp4"`. Ajoutez `poster: "assets/images/miniature.jpg"` pour choisir la miniature.
- La vidéo ne se charge qu’au clic, et le bouton « Agrandir » l’ouvre en grand.
- `zone` : `"accueil"`, `"emitech"` ou `"galerie"`.

**Nouveau projet, expérience, certification, engagement** : copiez une ligne du bloc correspondant (`projets`, `experiences`, `certifications`, `engagement`) et modifiez-la. Pour un certificat, placez le PDF dans `assets/documents/` et renseignez `fichier`.

**Réseaux sociaux, e-mail, WhatsApp** : renseignez `social` et `contact` (WhatsApp : chiffres seulement, indicatif pays inclus, sans « + »).

**Formulaire** : le formulaire d’envoi n’est pas activé pour le moment, afin d’éviter un bouton qui ne transmettrait aucun message. Le portfolio affiche déjà l’adresse e-mail et le lien WhatsApp. Pour activer le formulaire plus tard, créez un formulaire sur formspree.io puis renseignez son identifiant dans `contact.formspree`.

## Optimiser les images
Format JPG ou WebP, largeur maximale 1600 px, moins de 300 Ko par image (squoosh.app, gratuit). Évitez les espaces et accents dans les noms de fichiers.

## Mettre à jour le site sur GitHub
1. Ouvrez votre dépôt sur github.com.
2. **Modifier un texte ou un lien** : cliquez sur `content.js`, puis sur l’icône crayon. Modifiez, puis **Commit changes**.
3. **Ajouter une image ou un PDF** : ouvrez le dossier voulu (ex. `assets/images`), cliquez sur **Add file → Upload files**, déposez le fichier, puis **Commit changes**.
4. Attendez 1 à 3 minutes, puis rechargez le site (Ctrl+F5).

Si une image n’apparaît pas, vérifiez que le chemin dans `content.js` correspond exactement au nom du fichier (majuscules comprises).

## Première publication
Voir les étapes GitHub Pages données précédemment : dépôt public, envoi des fichiers, puis **Settings → Pages → Deploy from a branch → main / (root)**.
