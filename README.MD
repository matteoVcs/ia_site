# Plateforme de Réservation de Voyages

Une application moderne et interactive de réservation de voyages construite avec React et TypeScript. Cette plateforme permet aux utilisateurs d'explorer des destinations, de réserver des voyages et d'interagir avec un chatbot IA pour l'assistance voyage.

## Fonctionnalités

- **Explorateur de Destinations** - Parcourez et découvrez les destinations de voyage
- **Assistant de Réservation** - Processus de réservation guidé étape par étape
- **Chatbot IA** - Assistance voyage en temps réel et recommandations
- **Design Réactif** - Interface conviviale pour mobile avec Tailwind CSS
- **Effets d'Animation Temporelle** - Animations et effets visuels engageants

## Stack Technologique

- **Framework Frontend**: React 18 avec TypeScript
- **Outil de Construction**: Vite
- **Stylisation**: Tailwind CSS
- **PostCSS**: Pour le traitement CSS avancé
- **Linting**: ESLint

## Structure du Projet

```
src/
├── components/
│   ├── BookingWizard.tsx    # Interface de réservation multi-étapes
│   ├── Chatbot.tsx          # Assistant de chat IA
│   ├── Destinations.tsx     # Page de liste des destinations
│   ├── Footer.tsx           # Composant pied de page
│   ├── Header.tsx           # En-tête de navigation
│   ├── Hero.tsx             # Section hero de page d'accueil
│   ├── Testimonials.tsx     # Témoignages d'utilisateurs
│   └── TimeJumpEffect.tsx   # Effets d'animation
├── App.tsx                  # Composant principal de l'application
├── main.tsx                 # Point d'entrée
└── index.css                # Styles globaux
```

## Démarrage Rapide

### Installation

```bash
npm install
```

### Développement

```bash
npm run dev
```

Démarre le serveur de développement à `http://localhost:5173`

### Construction

```bash
npm run build
```

Crée un build optimisé pour la production dans le répertoire `dist/`.

### Aperçu

```bash
npm run preview
```

Prévisualise le build de production en local.

## Fichiers de Configuration

- **`tailwind.config.js`** - Personnalisation de Tailwind CSS
- **`postcss.config.js`** - Configuration des plugins PostCSS
- **`vite.config.ts`** - Configuration du bundler Vite
- **`tsconfig.json`** - Options du compilateur TypeScript
- **`eslint.config.js`** - Règles de qualité et de style du code

## Variables d'Environnement

Créez un fichier `.env` à la racine du projet pour la configuration spécifique à l'environnement.

## Licence

Ce projet est open source et disponible sous la licence MIT.
