# Earth Sanitation, refonte du site

**Version retenue : le design A.** Le site final, prêt à mettre en ligne, est dans `site/` (16 pages et une page d'erreur).
Il se construit avec `node source/build.mjs --site`. Envoyer tout le contenu de `site/` à la racine de l'hébergement,
fichiers `.htaccess` (Apache, OVH) et `_redirects` (Netlify) compris : ils redirigent les anciennes adresses.
Avant la mise en ligne : ajouter le nom de l'hébergeur dans `LEGAL` (`source/contenu.mjs`), puis reconstruire.

## Propositions de départ

Trois propositions de design, chacune en site multi-pages complet (12 pages, 16 pour le A avec les villes).

| Dossier | Idée |
|---|---|
| `propositions/design-a-vert-vif` | Vert du logo, blanc et jaune soleil, vidéo d'eau vive |
| `propositions/design-b-sous-la-maison` | Vert et or du logo, une canalisation traverse tout le site |
| `propositions/design-c-ligne-directe` | Rouge brique, numéro géant et choix du symptôme |

Ouvrir `index.html` dans un dossier pour voir le site.

- Textes : `source/contenu.mjs`
- Mise en page et couleurs : `source/designs.mjs`, `source/base.css`
- Vidéos : `source/videos/` (`entete-*` en haut de page, `intervention-*` et `fosse-*` pour les films explicatifs, `terrain` pour le montage de l'accueil)
- Reconstruire : `node source/build.mjs` (aucune dépendance)

Les adresses de pages reprennent celles du site actuel pour conserver le référencement.

Vidéos d'en-tête : Mixkit 17417 (A et B), Mixkit 2845 (C). `terrain` est un montage de photos de l'entreprise.
Polices sous licence OFL : Schibsted Grotesk, Lexend, Archivo.
