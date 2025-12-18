import { describe, it, expect } from 'vitest';
import {
  calculerQuantiteTotale,
  calculerValeurInvestie,
  calculerValeurEstimee,
  calculerProfitPotentiel,
  filtrerParCondition,
  calculerStatsVentes,
  trouverTopPerformers,
  grouperParMois,
  compterParMarque
} from '../src/analytics.js';

describe('Analytics - calculerQuantiteTotale()', () => {
  it('calcule la quantité totale', () => {
    const stock = [
      { quantite: 5 },
      { quantite: 3 },
      { quantite: 2 }
    ];
    expect(calculerQuantiteTotale(stock)).toBe(10);
  });

  it('gère un stock vide', () => {
    expect(calculerQuantiteTotale([])).toBe(0);
  });

  it('gère les quantités manquantes', () => {
    const stock = [
      { quantite: 5 },
      {},
      { quantite: 3 }
    ];
    expect(calculerQuantiteTotale(stock)).toBe(8);
  });
});

describe('Analytics - calculerValeurInvestie()', () => {
  it('calcule la valeur totale investie', () => {
    const stock = [
      { prixAchat: 100, quantite: 2 },
      { prixAchat: 50, quantite: 1 }
    ];
    expect(calculerValeurInvestie(stock)).toBe(250);
  });

  it('utilise quantite=1 par défaut', () => {
    const stock = [
      { prixAchat: 100 }
    ];
    expect(calculerValeurInvestie(stock)).toBe(100);
  });

  it('gère un stock vide', () => {
    expect(calculerValeurInvestie([])).toBe(0);
  });
});

describe('Analytics - calculerValeurEstimee()', () => {
  it('calcule la valeur estimée', () => {
    const stock = [
      { prixVente: 150, quantite: 2 },
      { prixVente: 80, quantite: 1 }
    ];
    expect(calculerValeurEstimee(stock)).toBe(380);
  });

  it('gère un stock vide', () => {
    expect(calculerValeurEstimee([])).toBe(0);
  });
});

describe('Analytics - calculerProfitPotentiel()', () => {
  it('calcule le profit potentiel', () => {
    const stock = [
      { prixAchat: 100, prixVente: 150, quantite: 1 },
      { prixAchat: 50, prixVente: 80, quantite: 1 }
    ];
    // (150 + 80) - (100 + 50) = 80
    expect(calculerProfitPotentiel(stock)).toBe(80);
  });

  it('gère les profits négatifs', () => {
    const stock = [
      { prixAchat: 150, prixVente: 100, quantite: 1 }
    ];
    expect(calculerProfitPotentiel(stock)).toBe(-50);
  });
});

describe('Analytics - filtrerParCondition()', () => {
  it('filtre par condition Neuf', () => {
    const stock = [
      { nom: 'Air Force 1', condition: 'Neuf' },
      { nom: 'Jordan 1', condition: 'Occasion' },
      { nom: 'Dunk Low', condition: 'Neuf' }
    ];
    const neufs = filtrerParCondition(stock, 'Neuf');
    expect(neufs).toHaveLength(2);
    expect(neufs[0].nom).toBe('Air Force 1');
  });

  it('filtre par condition Occasion', () => {
    const stock = [
      { nom: 'Air Force 1', condition: 'Neuf' },
      { nom: 'Jordan 1', condition: 'Occasion' }
    ];
    const occasions = filtrerParCondition(stock, 'Occasion');
    expect(occasions).toHaveLength(1);
    expect(occasions[0].nom).toBe('Jordan 1');
  });

  it('retourne un tableau vide si aucune correspondance', () => {
    const stock = [{ condition: 'Neuf' }];
    expect(filtrerParCondition(stock, 'Occasion')).toHaveLength(0);
  });
});

describe('Analytics - calculerStatsVentes()', () => {
  it('calcule les statistiques de ventes', () => {
    const ventes = [
      { prixVente: 200, marge: 50 },
      { prixVente: 150, marge: 30 },
      { prixVente: 100, marge: 20 }
    ];
    const stats = calculerStatsVentes(ventes);

    expect(stats.totalVentes).toBe(3);
    expect(stats.chiffreAffaires).toBe(450);
    expect(stats.profitTotal).toBe(100);
    expect(stats.tauxMarge).toBe(22); // 100/450 ≈ 22%
  });

  it('gère un tableau vide', () => {
    const stats = calculerStatsVentes([]);
    expect(stats.totalVentes).toBe(0);
    expect(stats.chiffreAffaires).toBe(0);
    expect(stats.profitTotal).toBe(0);
    expect(stats.tauxMarge).toBe(0);
  });

  it('gère un CA nul', () => {
    const ventes = [
      { prixVente: 0, marge: 0 }
    ];
    const stats = calculerStatsVentes(ventes);
    expect(stats.tauxMarge).toBe(0);
  });
});

describe('Analytics - trouverTopPerformers()', () => {
  it('trouve les top performers', () => {
    const ventes = [
      { id: 'v1', itemId: 'i1', marge: 100 },
      { id: 'v2', itemId: 'i2', marge: 50 },
      { id: 'v3', itemId: 'i3', marge: 75 }
    ];
    const stock = [
      { id: 'i1', nom: 'Article 1' },
      { id: 'i2', nom: 'Article 2' },
      { id: 'i3', nom: 'Article 3' }
    ];

    const top = trouverTopPerformers(ventes, stock, 2);
    expect(top).toHaveLength(2);
    expect(top[0].vente.marge).toBe(100);
    expect(top[1].vente.marge).toBe(75);
  });

  it('exclut les ventes sans article correspondant', () => {
    const ventes = [
      { itemId: 'inexistant', marge: 100 }
    ];
    const stock = [];

    const top = trouverTopPerformers(ventes, stock);
    expect(top).toHaveLength(0);
  });

  it('limite le nombre de résultats', () => {
    const ventes = Array(10).fill(null).map((_, i) => ({
      itemId: `i${i}`,
      marge: i * 10
    }));
    const stock = Array(10).fill(null).map((_, i) => ({
      id: `i${i}`,
      nom: `Article ${i}`
    }));

    const top = trouverTopPerformers(ventes, stock, 5);
    expect(top).toHaveLength(5);
  });
});

describe('Analytics - grouperParMois()', () => {
  it('groupe les ventes par mois', () => {
    const ventes = [
      { date: '2025-01-15', marge: 50 },
      { date: '2025-01-20', marge: 30 },
      { date: '2025-02-10', marge: 40 }
    ];

    const groupes = grouperParMois(ventes);
    expect(groupes['2025-01']).toHaveLength(2);
    expect(groupes['2025-02']).toHaveLength(1);
  });

  it('gère un tableau vide', () => {
    expect(grouperParMois([])).toEqual({});
  });

  it('utilise le mois actuel pour les dates manquantes', () => {
    const ventes = [{ marge: 50 }];
    const groupes = grouperParMois(ventes);
    const moisActuel = new Date().toISOString().slice(0, 7);
    expect(groupes[moisActuel]).toBeDefined();
  });
});

describe('Analytics - compterParMarque()', () => {
  it('compte les articles par marque', () => {
    const stock = [
      { marque: 'Nike', quantite: 5 },
      { marque: 'Adidas', quantite: 3 },
      { marque: 'Nike', quantite: 2 }
    ];

    const counts = compterParMarque(stock);
    expect(counts.Nike).toBe(7);
    expect(counts.Adidas).toBe(3);
  });

  it('utilise "Autre" pour les marques manquantes', () => {
    const stock = [
      { quantite: 5 }
    ];

    const counts = compterParMarque(stock);
    expect(counts.Autre).toBe(5);
  });

  it('gère un stock vide', () => {
    expect(compterParMarque([])).toEqual({});
  });
});
