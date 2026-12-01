# Ringo Studio

Éditeur de portrait animé : expressions, clignement automatique, synchro labiale, boîte de dialogue, fonds, calques importés, export PNG et vidéo.

## Fichiers de sprites

Les sprites (`sprites/`, `data.js`, `data.json`) ne sont pas versionnés : ce dépôt est public. Ils sont dans l'archive `ringo-studio.zip` ; copie-les à côté de `index.html`.

## Lancer l'app

Double-clique sur `index.html` : elle s'ouvre dans ton navigateur, sans serveur ni installation.
Les sprites sont chargés depuis `data.js`. Si ce fichier est absent, l'app lit `data.json`, ce qui demande un petit serveur local :

```bash
python3 -m http.server 8000
```

puis ouvre http://localhost:8000.

## Contenu

| Élément | Rôle |
|---|---|
| `index.html` | L'application complète (HTML, CSS, JS dans un seul fichier) |
| `data.js` | Tous les sprites en base64, pour ouvrir l'app sans serveur |
| `data.json` | Les mêmes sprites au format JSON (`eyes`, `mouths`, `base`, `arms`, `chin`) |
| `sprites/base/b000.webp` | Corps 1024 × 1024 |
| `sprites/arms/a010.webp` | Bras droit (gant), 512 × 512, dessiné sur la toile 1024 du corps |
| `sprites/chin/chin.webp` | Menton commun à toutes les bouches, 256 × 128 |
| `sprites/eyes/eXY0-2.webp` | 101 yeux, 256 × 128. Dernier chiffre : 0 ouvert, 1 mi-clos, 2 fermé |
| `sprites/mouths/mXY0-2.webp` | 65 bouches, 256 × 128. Dernier chiffre : 0 fermée, 1 entrouverte, 2 ouverte |

## Positions des calques

Coordonnées dans le canvas 720 × 680 (vue Buste), ordre de dessin :

1. Corps : x = −120, y = 0, taille 1024
2. Bras droit (facultatif) : même position et taille que le corps
3. Menton : x = 170, y = 270
4. Yeux : x = 158, y = 178. Bas du sprite fondu sur 16 px
5. Bouche : x = 170, y = 270

Au chargement, l'app nettoie aussi la zone de peau du corps qui dépasse sous la mâchoire (fonction `cleanJaw`).

## Ajouter des poses ou un bras gauche

Onglet Scène, « Bras et calques » : importe des PNG ou WebP à fond transparent, cadrés sur la même toile que le corps (1024 × 1024, ou 512 × 512 comme le bras). Les calques importés restent dans le navigateur (IndexedDB). Pour les intégrer à l'app de façon permanente, ajoute-les dans `data.json` et `data.js` (groupe `arms` ou `base`) et dans le code de `compose()`.
