# MyApp - Application Ionic React

Application mobile de gestion de films développée avec Ionic React et Capacitor.

## Fonctionnalités

- 📱 Affichage d'une liste de films
- ➕ Ajout de nouveaux films avec formulaire
- 📷 Prise de photos avec la caméra de l'appareil
- ❤️ Système de favoris (like/unlike)
- 🎨 Interface moderne avec Ionic Components

## Technologies utilisées

- **Ionic React** - Framework UI pour applications mobiles
- **React** - Bibliothèque JavaScript pour l'interface utilisateur
- **Capacitor** - Runtime natif pour accéder aux fonctionnalités de l'appareil
- **React Router** - Navigation entre les pages
- **Vite** - Outil de build rapide

## Prérequis

- Node.js (version 16 ou supérieure)
- npm ou yarn
- Android Studio (pour le développement Android)

## Installation

1. Cloner le dépôt :
```bash
git clone https://github.com/VOTRE_USERNAME/myApp.git
cd myApp
```

2. Installer les dépendances :
```bash
npm install
```

## Développement

Lancer l'application en mode développement :
```bash
npm run dev
```

## Build

Construire l'application pour la production :
```bash
npm run build
```

## Android

Pour tester sur Android :
```bash
npx cap sync android
npx cap open android
```

## Structure du projet

```
myApp/
├── src/
│   ├── components/     # Composants réutilisables
│   ├── pages/          # Pages de l'application
│   ├── data/           # Données statiques
│   └── theme/          # Variables de thème
├── android/            # Projet Android natif
└── public/            # Fichiers publics
```

## Auteur

Développé avec ❤️ en utilisant Ionic React

