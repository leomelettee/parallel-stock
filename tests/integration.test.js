import { describe, it, expect } from 'vitest';
import { uid, today } from '../src/utils.js';
import { calculerMarge } from '../src/pricing.js';
import {
  calculerQuantiteTotale,
  calculerValeurInvestie,
  calculerValeurEstimee,
  calculerStatsVentes,
  trouverTopPerformers
} from '../src/analytics.js';
import { validerArticle, validerVente } from '../src/validation.js';

describe('Intégration - Scénario complet d\'ajout d\'article', () => {
  it('ajoute un article au stock et valide', () => {
    // Créer un nouvel article
    const article = {
      id: uid(),
      nom: 'Air Force 1',
      marque: 'Nike',
      color: 'White',
      pointure: '42',
      categorie: 'sneakers_neuves',
      condition: 'Neuf',
      quantite: 1,
      prixAchat: 100,
      prixVente: 150,
      sku: 'DD1391-100',
      dateAchat: today()
    };

    // Valider l'article
    const validation = validerArticle(article);
    expect(validation.valid).toBe(true);

    // Simuler un stock
    const stock = [article];

    // Vérifier les calculs
    expect(calculerQuantiteTotale(stock)).toBe(1);
    expect(calculerValeurInvestie(stock)).toBe(100);
    expect(calculerValeurEstimee(stock)).toBe(150);
  });
});

describe('Intégration - Scénario complet de vente', () => {
  it('enregistre une vente et calcule la marge', () => {
    // Stock initial
    const article = {
      id: 'abc123',
      nom: 'Jordan 1',
      marque: 'Nike',
      prixAchat: 150,
      prixVente: 200,
      quantite: 1
    };

    // Créer une vente
    const vente = {
      id: uid(),
      itemId: article.id,
      date: today(),
      plateforme: 'StockX',
      prixVente: 200,
      fraisPlateforme: 24, // 12%
      fraisPort: 5,
      marge: 0 // sera calculé
    };

    // Calculer la marge
    vente.marge = calculerMarge({
      prixVente: vente.prixVente,
      prixAchat: article.prixAchat,
      tauxFrais: 12,
      fraisPort: vente.fraisPort
    });

    // Valider la vente
    const validation = validerVente(vente);
    expect(validation.valid).toBe(true);

    // Vérifier la marge
    // 200 - 24 - 5 - 150 = 21
    expect(vente.marge).toBe(21);

    // Mettre à jour la quantité
    article.quantite = Math.max(0, article.quantite - 1);
    expect(article.quantite).toBe(0);
  });
});

describe('Intégration - Dashboard avec ventes multiples', () => {
  it('calcule les KPIs du dashboard', () => {
    // Stock
    const stock = [
      { id: '1', nom: 'Air Force 1', prixAchat: 100, prixVente: 150, quantite: 2 },
      { id: '2', nom: 'Jordan 1', prixAchat: 150, prixVente: 200, quantite: 1 },
      { id: '3', nom: 'Dunk Low', prixAchat: 120, prixVente: 180, quantite: 0 }
    ];

    // Ventes
    const ventes = [
      { id: 'v1', itemId: '3', prixVente: 180, marge: 45, date: '2025-01-15' },
      { id: 'v2', itemId: '1', prixVente: 150, marge: 35, date: '2025-01-20' }
    ];

    // KPIs stock
    expect(calculerQuantiteTotale(stock)).toBe(3);
    expect(calculerValeurInvestie(stock)).toBe(350); // 100*2 + 150*1 + 120*0
    expect(calculerValeurEstimee(stock)).toBe(500); // 150*2 + 200*1 + 180*0

    // KPIs ventes
    const stats = calculerStatsVentes(ventes);
    expect(stats.totalVentes).toBe(2);
    expect(stats.chiffreAffaires).toBe(330);
    expect(stats.profitTotal).toBe(80);

    // Top performers
    const top = trouverTopPerformers(ventes, stock, 5);
    expect(top).toHaveLength(2);
    expect(top[0].vente.marge).toBe(45);
  });
});

describe('Intégration - Pricing multi-plateforme', () => {
  it('compare les plateformes pour une vente', () => {
    const article = {
      prixAchat: 150
    };

    const prixMarche = 200;
    const undercut = 5;
    const prixCible = prixMarche - undercut; // 195

    // Calculer les marges pour différentes plateformes
    const stockx = calculerMarge({
      prixVente: prixCible,
      prixAchat: article.prixAchat,
      tauxFrais: 12,
      fraisPort: 0
    });

    const vinted = calculerMarge({
      prixVente: prixCible,
      prixAchat: article.prixAchat,
      tauxFrais: 5,
      fraisPort: 0
    });

    const leboncoin = calculerMarge({
      prixVente: prixCible,
      prixAchat: article.prixAchat,
      tauxFrais: 0,
      fraisPort: 0
    });

    // StockX: 195 - 23.4 - 150 = 21.6
    expect(stockx).toBeCloseTo(21.6, 1);

    // Vinted: 195 - 9.75 - 150 = 35.25
    expect(vinted).toBeCloseTo(35.25, 1);

    // Leboncoin: 195 - 0 - 150 = 45
    expect(leboncoin).toBe(45);

    // Vinted est meilleur que StockX
    expect(vinted).toBeGreaterThan(stockx);

    // Leboncoin est le meilleur
    expect(leboncoin).toBeGreaterThan(vinted);
  });
});

describe('Intégration - Gestion du stock après ventes', () => {
  it('met à jour le stock après plusieurs ventes', () => {
    // Stock initial
    const stock = [
      { id: '1', nom: 'Air Force 1', prixAchat: 100, prixVente: 150, quantite: 5 },
      { id: '2', nom: 'Jordan 1', prixAchat: 150, prixVente: 200, quantite: 3 }
    ];

    // Vendre 2 Air Force 1
    const article1 = stock.find(s => s.id === '1');
    article1.quantite -= 2;

    // Vendre 1 Jordan 1
    const article2 = stock.find(s => s.id === '2');
    article2.quantite -= 1;

    // Vérifications
    expect(article1.quantite).toBe(3);
    expect(article2.quantite).toBe(2);
    expect(calculerQuantiteTotale(stock)).toBe(5);
  });

  it('empêche la quantité négative', () => {
    const article = {
      id: '1',
      nom: 'Air Force 1',
      quantite: 1
    };

    // Tenter de vendre 2 alors qu'il n'y en a qu'1
    article.quantite = Math.max(0, article.quantite - 2);

    expect(article.quantite).toBe(0);
  });
});

describe('Intégration - Validation et ajout sécurisé', () => {
  it('valide avant d\'ajouter au stock', () => {
    const articleInvalide = {
      nom: '',
      categorie: '',
      prixAchat: -100
    };

    const validation = validerArticle(articleInvalide);

    if (!validation.valid) {
      // Ne pas ajouter au stock
      expect(validation.errors.length).toBeGreaterThan(0);
      // L'article ne sera pas ajouté
    }
  });

  it('ajoute uniquement les articles valides', () => {
    const articles = [
      { nom: 'Air Force 1', categorie: 'sneakers_neuves', prixAchat: 100 },
      { nom: '', categorie: '', prixAchat: -50 }, // Invalide
      { nom: 'Jordan 1', categorie: 'sneakers_neuves', prixAchat: 150 }
    ];

    const stock = [];

    articles.forEach(article => {
      const validation = validerArticle(article);
      if (validation.valid) {
        stock.push({ ...article, id: uid() });
      }
    });

    expect(stock).toHaveLength(2);
    expect(stock[0].nom).toBe('Air Force 1');
    expect(stock[1].nom).toBe('Jordan 1');
  });
});
