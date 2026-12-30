# Kaay Jang — Front-end (Plateforme de cours en ligne)

Interface web React de la plateforme d'apprentissage en ligne **Kaay Jang**, permettant de parcourir des cours, suivre sa progression et participer à des sessions vidéo **en direct avec LiveKit**.

> **API Back-end associée** : [Projets_Etudiants_Nodejs](https://github.com/mbackeabdoul/Projets_Etudiants_Nodejs)

## Fonctionnalités

- **Authentification & gestion des utilisateurs** (`src/features/auth`, `src/features/users`).
- **Catalogue & gestion des cours** (`src/features/courses`) : consultation des modules, leçons et contenus.
- **Inscriptions & tableau de bord** (`src/features/enrollments`, `src/features/dashboard`) : suivi des cours rejoints et de la progression.
- **Cours en direct (Live)** (`src/features/lives`) : salles audio/vidéo en temps réel propulsées par `livekit-client`.

## Architecture

Le code est organisé par **fonctionnalités (*feature-based architecture*)** :

```text
src/
├── app/            # Routage principal et configuration globale
├── features/       # Modules métier (auth, courses, dashboard, enrollments, lives, users)
├── shared/         # Composants, services HTTP et utilitaires partagés
└── styles/         # Feuilles de style globales
```

## Stack technique

- **Front-end** : React 19, Vite 8, React Router 7
- **Temps réel & HTTP** : `livekit-client`, Axios
- **UI & qualité** : Lucide React, React Hot Toast, Oxlint

## Installation locale

```bash
git clone https://github.com/mbackeabdoul/Kaay_jang.git
cd Kaay_jang
npm install
npm run dev
```

## Scripts utiles

```bash
npm run dev       # Serveur de développement Vite
npm run build     # Build de production
npm run lint      # Analyse statique Oxlint
npm run preview   # Aperçu du build local
```

## Auteur

**Abdoul Khoudoss Mbacké** — [Portfolio](https://abdoulkhoudoss.netlify.app) · [LinkedIn](https://www.linkedin.com/in/abdou-khoudoss-mbacke-bb7746185/)
