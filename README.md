# HtmlHelper 🧩

Un **vrai site multi-pages** façon wiki (style DokuWiki / wiki Batocera) pour apprendre le HTML, le CSS et le JavaScript : chaque article est sa propre page, affichée pleine page, avec fil d'Ariane, navigation précédent/suivant et sidebar globale.

## Structure du site

```
├── index.html        ← accueil : parcours débutant + sommaire de tous les articles
├── style.css         ← styles partagés par toutes les pages
├── script.js         ← interactions partagées (copier, quiz, éditeurs, constructeur…)
└── pages/            ← tous les articles, chacun sur sa page
    ├── parcours.html     ← crée ton premier site en 5 étapes
    ├── exo-*.html, quiz.html  ← 5 exercices interactifs + quiz
    ├── constructeur.html ← constructeur de page en glisser-déposer
    ├── g-*.html          ← 7 guides (HTML, CSS, JS, fichiers, responsive, publication, a11y)
    └── *.html            ← 50 blocs, chacun sur sa page
```

## Contenu

- **🎓 Parcours débutant** : 5 étapes pour créer son premier site, de la structure à la mise en ligne
- **📝 5 exercices interactifs** : éditeur de code intégré, exécution dans un aperçu live, vérification automatique + **quiz** à correction instantanée
- **🛠️ Constructeur de page** : glissez-déposez des éléments, réordonnez-les, puis copiez le code HTML+CSS complet généré
- **7 guides explicatifs** : structure d'une page HTML, le CSS, le JavaScript, l'organisation des fichiers, le responsive, la publication (GitHub Pages), l'accessibilité
- **50 blocs** (dont une catégorie « Bases » : icônes, favicon, liens, div/span, classes/id, commentaires, entités, balises meta), chacun sur sa propre page avec : description, démo, code copiable, code expliqué balise par balise, variantes utiles, conseils d'accessibilité, personnalisation CSS, **exemple complet HTML+CSS+JS copiable en un clic** (fichier `essai.html` fonctionnel tel quel), encadré **« Comment l'intégrer »** (HTML / CSS / JS), cas d'usage, bonnes pratiques, erreurs fréquentes et articles liés

## Fonctionnalités

- Navigation wiki : sidebar globale, fil d'Ariane, précédent/suivant, recherche (depuis n'importe quelle page)
- Zéro dépendance : HTML, CSS et JavaScript natifs — déployable tel quel sur GitHub Pages
