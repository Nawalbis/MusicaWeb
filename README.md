# MusicaWeb

Site web interactif présentant 10 artistes et leurs univers musicaux, avec une sélection d'albums et des extraits audio.

## Description

MusicaWeb est un projet de base de données musicale interactive développé en HTML/CSS/JavaScript. Le site permet d'explorer l'univers de 10 artistes à travers leurs albums emblématiques, avec des transitions et un lecteur audio intégré.

## Artistes

- Amy Winehouse 
- Pink Floyd 
- Radiohead 
- Nina Simone 
- Tame Impala 
- Janelle Monae 
- FKA twigs 
- SOPHIE 
- Daft Punk 
- Oklou

## Fonctionnalités

- Navigation fluide avec transitions
- Barre déroulante interactive pour parcourir les albums
- Lecteur audio avec visualisation animée
- 3 albums par artiste avec descriptions détaillées

## Technologies

- HTML / CSS / JavaScript
- GSAP (animations)
- Barba.js (transitions entre pages)
- Google Fonts (Anonymous Pro)

## Installation
```bash
git clone https://github.com/ton-username/musicaweb.git
cd musicaweb
```

Ouvrir `index.html` dans un navigateur.

## Structure
```
musicaweb/
├── index.html              # Page d'accueil
├── artists.html            # Liste des artistes
├── artistes/              # Dossier par artiste
│   └── [artiste]/
│       ├── [artiste].html  # Présentation
│       ├── albums.html     # Carrousel
│       └── albums/         # Pages albums
├── img/                    # Images
└── pistes_mp4/            # Extraits audio
```

## Utilisation

1. Scroll sur la page d'accueil pour accéder aux artistes
2. Cliquer sur un artiste pour découvrir son univers
3. Naviguer dans le carrousel d'albums avec les flèches
4. Cliquer sur un album pour voir les détails et écouter un extrait

## Auteur

BISIAUX Nawal - Projet réalisé dans le cadre de ma formation en école d'ingénieur