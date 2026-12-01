# Meta ads — -15% code ODD15 · toutes les tailles dispo

| Fichier | Format | Placement Meta |
|---|---|---|
| `export/01-promo-feed.jpg` | 1080×1350 (4:5) | Fil Facebook / Instagram |
| `export/02-promo-story.jpg` | 1080×1920 (9:16) | Stories / Reels |
| `export/03-outfit-full-black.jpg` | 1080×1350 | Fil (carrousel ou pub seule) |
| `export/04-outfit-brun-fonce.jpg` | 1080×1350 | Fil |
| `export/05-outfit-stay-odd.jpg` | 1080×1350 | Fil |
| `export/06-outfits-story.jpg` | 1080×1920 | Stories / Reels |

Les versions 9:16 gardent le texte entre 250 px et 1580 px (zone sûre Stories/Reels).

## Prix affichés (avec ODD15, -15 % par article)

| Article | Prix | Avec ODD15 |
|---|---|---|
| Jacket V2 | 159,99 $ | 135,99 $ |
| Snowpants V2 (noir, brun, beige) | 179,99 $ | 152,99 $ |
| Hoodie staysodd | 99,99 $ | 84,99 $ |
| Tactical belt | 44,99 $ | 38,24 $ |
| Outfit Full Black / Brun Foncé | 384,97 $ | 327,22 $ |
| Outfit Stay Odd | 324,97 $ | 276,22 $ |

## Modifier et ré-exporter

Les visuels sont en HTML/CSS dans `src/` (couleurs dans `src/styles.css`, variables `--volt`, `--blue`, `--purple`, `--orange`).

```
node render.mjs          # tout ré-exporter dans export/
node render.mjs 03 04    # seulement certains visuels
```

Nécessite Node et Playwright (Chromium).
