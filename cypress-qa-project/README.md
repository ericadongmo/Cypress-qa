# QA Cypress Tests — Application de gestion scolaire

Suite de tests end-to-end écrite avec [Cypress](https://www.cypress.io/) pour valider les fonctionnalités
d'une application de gestion scolaire : gestion des matières, saisie des notes, calcul des moyennes,
gestion des périodes/séquences et des évaluations.

## Objectif

Ce dépôt sert de démonstration de mes compétences en assurance qualité :
- Conception de cas de test structurés (actions / résultats attendus)
- Automatisation de scénarios fonctionnels et de cas limites
- Organisation des tests par module fonctionnel

## Structure du projet

```
cypress/
  e2e/
    matieres/       -> tests du module Matières
    notes/           -> tests du module Notes
    moyennes/        -> tests du module Moyennes
    periodes/        -> tests du module Périodes
    sequences/        -> tests du module Séquences
    evaluations/     -> tests du module Évaluations
  fixtures/          -> données de test (JSON)
  support/           -> commandes personnalisées (ex: login)
cypress.config.js     -> configuration Cypress (URL de base, etc.)
```

Chaque fichier de test est commenté avec un identifiant de user story et un chemin
(`user_story_Id`, `squash_path`), pour rester cohérent avec ma méthode de documentation des cas de test.

## Installation

```bash
npm install
```

## Lancer les tests

Mode interactif (interface graphique) :
```bash
npm run cypress:open
```

Mode headless (ligne de commande, pour CI) :
```bash
npm run cypress:run
```

## Configuration

Modifier `baseUrl` dans `cypress.config.js` pour pointer vers l'environnement à tester.

## Note

Les données (URLs, identifiants, noms d'élèves) utilisées dans ces tests sont fictives,
à des fins de démonstration.
