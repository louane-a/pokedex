# 🔴 Pokédex

Application web React pour explorer le Pokédex, rechercher un Pokémon, consulter sa fiche détaillée (stats, types, description) et constituer une équipe de 6 favoris.


[![React](https://img.shields.io/badge/React-61DAFB?style=for-the-badge&logo=react&logoColor=000)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=fff)](https://vite.dev/)
[![React Router](https://img.shields.io/badge/React_Router-CA4245?style=for-the-badge&logo=reactrouter&logoColor=fff)](https://reactrouter.com/)

## Liens

- **Site en ligne :** [pokedex-ece.netlify.app](https://pokedex-ece.netlify.app)
- **Dépôt GitHub :** [github.com/louane-a/pokedex](https://github.com/louane-a/pokedex)

## Membres du groupe

| Nom | GitHub | Rôle |
| --- | --- | --- |
| Amine TCHICH | [@aminetchich](https://github.com/aminetchich) | Développement |
| Louane Abittan | [@louane-a](https://github.com/louane-a) | Développement |
| Oualid Staifa | [@oualidstaifa](https://github.com/oualidstaifa) | Développement |

## Sujet & API

**Sujet :** Pokédex

**API :** [PokéAPI](https://pokeapi.co/) (`https://pokeapi.co/api/v2`) — gratuite, sans clé d’authentification.

| Endpoint | Usage |
| --- | --- |
| `/pokemon?limit=&offset=` | Liste paginée des Pokémon |
| `/pokemon/{id\|name}` | Fiche d’un Pokémon (stats, types, sprites) |
| `/pokemon-species/{id}` | Espèce (nom et description en français) |
| `/type` | Liste des types (menu déroulant) |
| `/type/{name}` | Filtre par type |

## Fonctionnalités

- Liste des Pokémon, avec pagination
- Fiche détaillée : stats, types, taille, poids, talents et description en français
- Recherche par nom ou numéro, avec filtre par type
- Équipe favorite (maximum 6 Pokémon), conservée dans `localStorage`
- Pokémon du jour sur la page d’accueil
- Mode sombre
- Interface responsive (mobile, tablette, desktop)
- Loaders et messages d’erreur pendant le chargement des données
- Toasts de confirmation (ajout à l’équipe)
- Page 404

## Couverture des exigences

| Exigence du brief | Implémentation |
| --- | --- |
| Au moins 4 pages, React Router, layout commun avec menu `NavLink`, page 404 | Routes ci-dessous, `Layout` partagé, fallback `*` |
| Page de détail d’un élément | `/pokemon/:id` (stats, types, description) |
| Appel API via un hook personnalisé, états de chargement et d’erreur | `useFetch` (`src/hooks/useFetch.js`) |
| Formulaire contrôlé | Barre de recherche et filtre par type |
| État partagé entre plusieurs pages | Équipe favorite via Context (`TeamContext`) + `localStorage` |
| Composants réutilisables | `PokemonCard`, `TypeBadge`, `StatBar`, `Loader`, `ErrorMessage`, `SearchBar`, `Pagination`, `Toast`, `TeamButton`, `ThemeToggle` |

## Routes

| Chemin | Page |
| --- | --- |
| `/` | Accueil (Pokémon du jour) |
| `/pokemons` | Liste des Pokémon |
| `/pokemon/:id` | Fiche détaillée |
| `/recherche` | Recherche et filtres |
| `/equipe` | Mon équipe |
| `*` | Page 404 |

## Arborescence du projet

```text
src/
├── components/          # PokemonCard, TypeBadge, StatBar, Loader, Toast, ThemeToggle…
├── pages/               # Accueil, liste, fiche, recherche, équipe, 404
├── hooks/
│   └── useFetch.js      # Hook d’appel API (loading / error / data)
├── context/
│   └── TeamContext.jsx  # Équipe favorite + persistance localStorage
├── layouts/
│   └── Layout.jsx       # En-tête, navigation NavLink, menu mobile
├── utils/               # pokemon.js (URL, formatage) et types.js (noms FR, couleurs)
├── App.jsx              # Déclaration des routes
└── main.jsx             # Point d’entrée
```

## Installation & lancement

Prérequis : [Node.js](https://nodejs.org/) (LTS) et npm.

```bash
git clone https://github.com/louane-a/pokedex.git
cd pokedex
npm install
npm run dev
```

L’application est alors disponible en local (en général sur `http://localhost:5173`).

Pour générer la version de production :

```bash
npm run build
```

## Déploiement

Le site est déployé sur **Netlify** : [pokedex-ece.netlify.app](https://pokedex-ece.netlify.app)

- Commande de build : `npm run build`, dossier publié : `dist` (configuré dans `netlify.toml`).
- Comme c’est une application monopage (SPA) avec React Router, toutes les URL sont redirigées vers `index.html` (fichier `public/_redirects` et règle dans `netlify.toml`). Sans ça, ouvrir directement `/pokemon/25` donnerait une erreur 404.


## Maquettes

Les maquettes UI/UX (desktop, tablette et mobile) sont disponibles sur Figma :

> 🎨 **[Fichier Figma](https://www.figma.com/design/hpXJHk1qbMlFkkFKNSyad1)** — design, mode sombre et prototypes cliquables (voir aussi [`maquettes/`](maquettes/README.md))

`main`.

## Crédits

- Données et images officielles via [PokéAPI](https://pokeapi.co/).
- Pokémon et tous les noms associés sont des marques déposées de **Nintendo**, **Game Freak** et **The Pokémon Company**.
