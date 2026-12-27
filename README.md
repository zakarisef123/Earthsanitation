# Earth Sanitation, refonte du site

Trois propositions de design, chacune en site multi-pages complet (12 pages).

| Dossier | Idée |
|---|---|
| `propositions/design-a-grand-ciel` | Bleu, blanc et jaune soleil, vidéo du camion et du technicien |
| `propositions/design-b-sous-la-maison` | Vert et or du logo, une canalisation traverse tout le site |
| `propositions/design-c-ligne-directe` | Rouge brique, numéro géant et choix du symptôme |

Ouvrir `index.html` dans un dossier pour voir le site.

- Textes : `source/contenu.mjs`
- Mise en page et couleurs : `source/designs.mjs`, `source/base.css`
- Vidéos : `source/videos/` (`entete-*` en haut de page, `intervention-*` pour le film explicatif)
- Reconstruire : `node source/build.mjs` (aucune dépendance)

Les adresses de pages reprennent celles du site actuel pour conserver le référencement.

Vidéos d'en-tête : Pexels 7584762 (A), Mixkit 17417 (A et B), Mixkit 2845 (C), et photos de l'entreprise (A).
Polices sous licence OFL : Schibsted Grotesk, Lexend, Archivo.
