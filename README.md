# Template Site Vitrine - Next.js + Sanity

Template prêt à l'emploi pour créer des sites vitrines clients avec :
- **Next.js 14** - Framework React moderne
- **Sanity CMS** - CMS headless pour que le client gère son contenu
- **Tailwind CSS** - Styling rapide et responsive
- **TypeScript** - Code typé et maintenable

## Structure du projet

```
├── app/
│   ├── (site)/          # Pages du site public
│   │   ├── layout.tsx   # Layout avec header/footer
│   │   └── page.tsx     # Page d'accueil
│   ├── studio/          # Sanity Studio (admin)
│   └── globals.css      # Styles globaux
├── components/
│   └── sections/        # Composants de sections
├── sanity/
│   ├── schemas/         # Définition des types de contenu
│   ├── lib/
│   │   ├── client.ts    # Client Sanity
│   │   └── queries.ts   # Requêtes GROQ
│   └── env.ts           # Variables d'environnement
└── sanity.config.ts     # Configuration Sanity Studio
```

## Installation rapide

### 1. Copier le template

```bash
cp -r _templates/sanity-vitrine-starter mon-client
cd mon-client
```

### 2. Créer un projet Sanity

1. Aller sur [sanity.io](https://sanity.io) et créer un compte
2. Créer un nouveau projet
3. Noter le **Project ID**

### 3. Configurer les variables d'environnement

```bash
cp .env.example .env.local
```

Puis remplir :
```
NEXT_PUBLIC_SANITY_PROJECT_ID=ton-project-id
NEXT_PUBLIC_SANITY_DATASET=production
```

### 4. Installer les dépendances

```bash
npm install
```

### 5. Lancer le projet

```bash
npm run dev
```

- Site : http://localhost:3000
- Studio (admin) : http://localhost:3000/studio

## Personnalisation pour chaque client

### 1. Modifier le nom du projet

Dans `sanity.config.ts` :
```typescript
title: 'Restaurant Le Bon Goût', // Nom du client
```

### 2. Adapter les couleurs

Dans `app/globals.css`, modifier les variables CSS :
```css
:root {
  --primary: 221.2 83.2% 53.3%; /* Couleur principale */
}
```

### 3. Personnaliser les schémas

Les schémas sont dans `sanity/schemas/`. Tu peux :
- Ajouter des champs
- Modifier les catégories
- Créer de nouveaux types de contenu

### 4. Ajouter des pages

Créer `app/(site)/[slug]/page.tsx` pour des pages dynamiques.

## Types de contenu disponibles

| Type | Description | Usage |
|------|-------------|-------|
| `siteSettings` | Paramètres globaux | Logo, contact, réseaux sociaux |
| `homepage` | Page d'accueil | Hero, à propos, CTA |
| `service` | Services | Liste des prestations |
| `realisation` | Portfolio | Projets réalisés |
| `page` | Pages libres | Mentions légales, etc. |

## Déploiement

### Vercel (recommandé)

1. Push le code sur GitHub
2. Connecter le repo sur [vercel.com](https://vercel.com)
3. Ajouter les variables d'environnement
4. Déployer !

### Variables à configurer sur Vercel

```
NEXT_PUBLIC_SANITY_PROJECT_ID=xxx
NEXT_PUBLIC_SANITY_DATASET=production
NEXT_PUBLIC_SANITY_API_VERSION=2024-01-01
```

## Accès client au Studio

Une fois déployé, le client accède à :
```
https://monsite.com/studio
```

Il peut :
- Modifier tous les textes
- Uploader des images
- Créer des services/réalisations
- Publier les changements

## Commandes utiles

```bash
# Développement
npm run dev

# Build production
npm run build

# Démarrer en production
npm start

# Linting
npm run lint
```

## Support

Template créé par Patrice Monat - Creative Solution Designer

---

**Bon développement !** 🚀
