# 🛒 Shopping Cart — Gestionnaire de Panier d'Achat

Simple projet JavaScript de gestion de panier d'achat électronique, réalisé dans le cadre d'un TP de tests logiciels.

## Description

L'application permet de gérer un panier d'achat avec les fonctionnalités suivantes :

- Ajouter / retirer des produits
- Modifier les quantités (avec vérification du stock)
- Appliquer des codes de réduction (`SAVE10`, `SAVE20`, `HALFOFF`)
- Calculer le sous-total, la remise et le total final
- Vider le panier

## Technologies utilisées

- **JavaScript (ES Modules)** — logique métier
- **Node.js** — environnement d'exécution
- **Vitest** — framework de tests unitaires
- **@vitest/coverage-v8** — calcul de la couverture de code (provider V8)

## Lancer les tests

```bash
npm test                 # exécuter les tests
npm run test:coverage    # tests + rapport de couverture
```

## Couverture de code

La couverture de code a été mesurée avec `@vitest/coverage-v8` et affichée via un rapport HTML généré dans le dossier `coverage/`.

| Métrique   | Résultat |
|------------|----------|
| Statements | **100%** (62/62) |
| Branches   | **100%** (33/33) |
| Functions  | **100%** (18/18) |
| Lines      | **100%** (52/52) |

> 100% de couverture sur l'ensemble du fichier `cart.js`.

