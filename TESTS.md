# 🧪 Documentation des Tests - PARALLEL .stock

## 📋 Vue d'ensemble

Ce projet utilise **Vitest** pour les tests unitaires et d'intégration. Les tests couvrent toutes les fonctions principales de l'application.

## 🚀 Installation

```bash
npm install
```

## ▶️ Lancer les tests

### Tous les tests
```bash
npm test
```

### Tests en mode watch (re-exécution automatique)
```bash
npm test -- --watch
```

### Tests avec interface graphique
```bash
npm run test:ui
```

### Tests avec couverture de code
```bash
npm run test:coverage
```

## 📁 Structure des tests

```
tests/
├── utils.test.js         # Tests des fonctions utilitaires
├── pricing.test.js       # Tests des calculs de pricing
├── analytics.test.js     # Tests des analytics et KPIs
├── validation.test.js    # Tests de validation
└── integration.test.js   # Tests de scénarios complets
```

## 📊 Modules testés

### `src/utils.js`
- ✅ Génération d'IDs uniques (`uid`)
- ✅ Formatage de dates (`today`)
- ✅ Formatage de nombres (`fmt`)
- ✅ Validation et parsing de SKU

**Couverture :** 29 tests

### `src/pricing.js`
- ✅ Calcul des frais de plateforme
- ✅ Calcul de la marge nette
- ✅ Calcul du taux de marge
- ✅ Calcul du prix optimal (undercut)
- ✅ Métriques multi-plateformes

**Couverture :** 25 tests

### `src/analytics.js`
- ✅ Calcul de quantité totale
- ✅ Calcul de valeur investie
- ✅ Calcul de valeur estimée
- ✅ Calcul de profit potentiel
- ✅ Filtrage par condition
- ✅ Statistiques de ventes
- ✅ Top performers
- ✅ Groupement par mois
- ✅ Comptage par marque

**Couverture :** 31 tests

### `src/validation.js`
- ✅ Validation d'articles
- ✅ Validation de ventes
- ✅ Validation de clients
- ✅ Sanitization (sécurité XSS)

**Couverture :** 24 tests

### Tests d'intégration
- ✅ Scénario complet d'ajout d'article
- ✅ Scénario complet de vente
- ✅ Dashboard avec ventes multiples
- ✅ Pricing multi-plateforme
- ✅ Gestion du stock après ventes
- ✅ Validation et ajout sécurisé

**Couverture :** 8 scénarios

## 📈 Total : **117+ tests**

## 🎯 Exemples de tests

### Test unitaire
```javascript
it('calcule la marge correctement', () => {
  const marge = calculerMarge({
    prixVente: 200,
    prixAchat: 150,
    tauxFrais: 10,
    fraisPort: 5
  });
  expect(marge).toBe(25); // 200 - 20 - 5 - 150
});
```

### Test d'intégration
```javascript
it('enregistre une vente et met à jour le stock', () => {
  const article = { id: '1', quantite: 5 };
  const vente = { itemId: '1', prixVente: 200 };

  article.quantite -= 1;

  expect(article.quantite).toBe(4);
});
```

## 🛡️ Sécurité

Les tests incluent des vérifications de sécurité :
- ❌ Prix négatifs refusés
- ❌ Quantités négatives refusées
- ❌ Données manquantes détectées
- ✅ Sanitization contre XSS

## 📝 Commandes utiles

```bash
# Lancer un fichier de test spécifique
npm test -- tests/pricing.test.js

# Lancer les tests avec un pattern
npm test -- --grep "calcul"

# Voir la couverture détaillée
npm run test:coverage
open coverage/index.html
```

## 🎨 Rapport de couverture

Après `npm run test:coverage`, ouvrez `coverage/index.html` dans votre navigateur pour voir :
- % de code couvert
- Lignes non testées
- Branches non couvertes
- Rapport visuel par fichier

## ✨ Bonnes pratiques

1. **Toujours lancer les tests avant un commit**
2. **Ajouter des tests pour chaque nouvelle fonctionnalité**
3. **Viser 80%+ de couverture de code**
4. **Tester les cas limites** (0, null, undefined, négatifs)
5. **Tester les scénarios d'erreur**

## 🐛 Debugging

Si un test échoue :
1. Lire le message d'erreur
2. Vérifier les valeurs attendues vs reçues
3. Utiliser `console.log()` dans le test
4. Lancer le test en mode watch : `npm test -- --watch`

## 📚 Ressources

- [Documentation Vitest](https://vitest.dev/)
- [Guide des matchers](https://vitest.dev/api/expect.html)
- [Testing Best Practices](https://github.com/goldbergyoni/javascript-testing-best-practices)
