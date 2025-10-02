# Critique de l'architecture

L'architecture actuelle est OK pour un petit projet personnel, mais est mauvaise pour un projet de niveau professionnel et/ou pour un gros projet.
Un des soucis principal est la séparation des fichiers par type (css, ejs, js) ce qui est difficile à maintenir ; tant qu'il y a trois fichiers par dossier, c'est OK, mais avec une quinzaine ou plus de fichiers, on ne s'y retrouve plus.

## Améliorations possibles

- Séparer la logique frontend et la logique backend
- Suivre une architecture MVC
- Séparer les fichiers par fonctionnalités et pas par type
- Pour les fichiers .ejs, séparer les pages et les components/composables

## Architecture proposée

M2-Workshops/
│ README.md
│
├── public/
│ ├── css/
│ │ ├── bootstrap.min.css
│ │ ├── index.css
│ │ └── workshop.css
│ └── js/
│ ├── index.js
│ ├── inMemoryWorkshop.js
│ └── mongoWorkshop.js
│
├── views/
│ ├── partials/
│ │ ├── head.ejs
│ │ └── footer.ejs
│ ├── index.ejs
│ └── workshop.ejs
│
└── server.js (ou app.js)
