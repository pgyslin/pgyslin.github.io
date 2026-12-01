# Portfolio BTS SIO SLAM — Gyslin Puyraimond

Site statique (HTML, CSS, JavaScript sans dépendance) qui sert de support à l'épreuve **E5 « Support et mise à disposition de services informatiques »** du BTS SIO (anciennement E4). Thème sombre par défaut, thème clair au choix, aucun cookie.

## Structure

| Fichier | Contenu |
| --- | --- |
| `index.html` | Accueil : présentation, réalisations à la une, contact |
| `parcours.html` | BTS SIO SLAM, diplômes, certifications, langues, projet professionnel |
| `stages.html` | Stage chez Interscience et stage de janvier 2027 |
| `realisations.html` | Liste des réalisations, avec filtres |
| `realisations/*.html` | Une fiche détaillée par réalisation |
| `competences.html` | Compétences techniques et compétences du bloc 1 (C1 à C6) |
| `veille.html` | Veille technologique : l'IA générative et le développement |
| `synthese.html` | Tableau de synthèse (version web) |
| `cv.html` | CV imprimable au format A4 |
| `mentions-legales.html` | Mentions légales et données personnelles |
| `assets/css/style.css` | Toute la mise en forme, dont les deux thèmes |
| `assets/js/main.js` | Thème, menu mobile, filtres, impression du CV |
| `assets/docs/` | Dossier prévu pour tes PDF (tableau officiel, attestations) |

## Voir le site sur ton ordinateur

Ouvre simplement `index.html` dans ton navigateur, ou lance un petit serveur depuis le dossier du projet :

```powershell
python -m http.server 8080
```

puis ouvre http://localhost:8080.

## Ce qu'il reste à compléter

Tout ce qui manque est signalé sur le site par un **encadré orange en pointillés**. Pour les retrouver dans le code, cherche `todo` dans VS Code (Ctrl+Maj+F).

- `stages.html` et `realisations/stage-interscience.html` : présentation d'Interscience, missions, outils, attestation de stage.
- `stages.html`, `synthese.html`, `cv.html` : entreprise et missions du stage de janvier 2027.
- `parcours.html` : score Pix après la session du 15 décembre 2026.
- `veille.html` : tes fiches de veille (un modèle est en commentaire dans le code) et la conclusion.
- `synthese.html` : liens vers le tableau officiel et les attestations, une fois déposés dans `assets/docs/`.
- `competences.html` : une réalisation pour la compétence C1 « Gérer le patrimoine informatique ».
- Chaque fiche de réalisation : lien vers le dépôt GitHub et captures d'écran (dans `assets/img/`).

### Ajouter une réalisation

1. Copie une fiche existante de `realisations/` et adapte son contenu.
2. Ajoute sa carte dans `realisations.html`.
3. Ajoute sa ligne dans `synthese.html` et mets à jour les totaux.
4. Ajoute-la dans les compétences concernées de `competences.html`.
5. Mets à jour les liens « précédente / suivante » en bas des fiches voisines, et `sitemap.xml`.

## Mettre le site en ligne avec GitHub Pages

1. Sur GitHub, crée un dépôt **public** nommé exactement `pgyslin.github.io`.
2. Dans un terminal ouvert dans le dossier du projet :

   ```powershell
   git init
   git add .
   git commit -m "Portfolio BTS SIO SLAM"
   git branch -M main
   git remote add origin https://github.com/pgyslin/pgyslin.github.io.git
   git push -u origin main
   ```

3. Sur GitHub, dans **Settings > Pages**, choisis « Deploy from a branch », la branche `main` et le dossier `/ (root)`.
4. Après une ou deux minutes, le site est en ligne sur https://pgyslin.github.io/.

Si tu choisis un autre nom de dépôt, l'adresse devient `https://pgyslin.github.io/nom-du-depot/` : mets alors à jour les adresses de `sitemap.xml`, `robots.txt` et `cv.html`. Si tu héberges le site ailleurs, change aussi l'hébergeur dans `mentions-legales.html`.

## Imprimer le CV en PDF

Ouvre `cv.html` et clique sur « Imprimer ou enregistrer en PDF », puis choisis « Enregistrer au format PDF ». Le CV tient sur une page A4.

## Avant l'examen

- [ ] Lire la circulaire nationale de la session 2027 sur siec.education.fr et les consignes de tes professeurs : intitulé et numéro de l'épreuve, dates de dépôt, documents à fournir.
- [ ] Remplir le tableau de synthèse officiel (modèle .xlsx de la circulaire) et l'apporter le jour de l'oral.
- [ ] Ajouter les attestations de stage.
- [ ] Remplacer tous les encadrés orange.
- [ ] Couvrir la compétence C1 « Gérer le patrimoine informatique ».
- [ ] Vérifier le site en ligne sur ordinateur et sur téléphone.
