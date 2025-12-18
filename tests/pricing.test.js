import { describe, it, expect } from 'vitest';
import {
  calculerFraisPlateforme,
  calculerMarge,
  calculerTauxMarge,
  calculerPrixOptimal,
  calculerMetriquesPlateformes
} from '../src/pricing.js';

describe('Pricing - calculerFraisPlateforme()', () => {
  it('calcule les frais correctement', () => {
    expect(calculerFraisPlateforme(100, 10)).toBe(10);
    expect(calculerFraisPlateforme(200, 12)).toBe(24);
    expect(calculerFraisPlateforme(150, 5)).toBe(7.5);
  });

  it('gère les frais à 0%', () => {
    expect(calculerFraisPlateforme(100, 0)).toBe(0);
  });

  it('gère les prix à 0', () => {
    expect(calculerFraisPlateforme(0, 10)).toBe(0);
  });
});

describe('Pricing - calculerMarge()', () => {
  it('calcule la marge sans frais', () => {
    const marge = calculerMarge({
      prixVente: 200,
      prixAchat: 150,
      tauxFrais: 0,
      fraisPort: 0
    });
    expect(marge).toBe(50);
  });

  it('calcule la marge avec frais de plateforme', () => {
    const marge = calculerMarge({
      prixVente: 200,
      prixAchat: 150,
      tauxFrais: 10,
      fraisPort: 0
    });
    // 200 - 20 (frais 10%) - 0 - 150 = 30
    expect(marge).toBe(30);
  });

  it('calcule la marge avec tous les frais', () => {
    const marge = calculerMarge({
      prixVente: 200,
      prixAchat: 150,
      tauxFrais: 10,
      fraisPort: 5
    });
    // 200 - 20 - 5 - 150 = 25
    expect(marge).toBe(25);
  });

  it('gère les marges négatives', () => {
    const marge = calculerMarge({
      prixVente: 100,
      prixAchat: 150,
      tauxFrais: 10,
      fraisPort: 5
    });
    // 100 - 10 - 5 - 150 = -65
    expect(marge).toBe(-65);
  });

  it('utilise les valeurs par défaut', () => {
    const marge = calculerMarge({
      prixVente: 200,
      prixAchat: 150
    });
    expect(marge).toBe(50);
  });
});

describe('Pricing - calculerTauxMarge()', () => {
  it('calcule le taux de marge en %', () => {
    expect(calculerTauxMarge(50, 200)).toBe(25);
    expect(calculerTauxMarge(30, 200)).toBe(15);
  });

  it('gère une marge nulle', () => {
    expect(calculerTauxMarge(0, 200)).toBe(0);
  });

  it('gère un prix de vente nul', () => {
    expect(calculerTauxMarge(50, 0)).toBe(0);
  });

  it('gère les marges négatives', () => {
    expect(calculerTauxMarge(-50, 200)).toBe(-25);
  });
});

describe('Pricing - calculerPrixOptimal()', () => {
  it('calcule le prix après undercut', () => {
    expect(calculerPrixOptimal(200, 5)).toBe(195);
    expect(calculerPrixOptimal(150, 10)).toBe(140);
  });

  it('gère un undercut de 0', () => {
    expect(calculerPrixOptimal(200, 0)).toBe(200);
    expect(calculerPrixOptimal(200)).toBe(200);
  });

  it('ne retourne jamais un prix négatif', () => {
    expect(calculerPrixOptimal(100, 150)).toBe(0);
  });
});

describe('Pricing - calculerMetriquesPlateformes()', () => {
  it('calcule les métriques pour plusieurs plateformes', () => {
    const resultat = calculerMetriquesPlateformes({
      prixMarche: 200,
      prixAchat: 150,
      autresCouts: 0,
      undercut: 5,
      fees: {
        StockX: 12,
        Vinted: 5,
        Ebay: 10
      }
    });

    expect(resultat).toHaveProperty('StockX');
    expect(resultat).toHaveProperty('Vinted');
    expect(resultat).toHaveProperty('Ebay');

    // StockX: 195 - 23.4 (12%) = 171.6 net, marge = 21.6
    expect(resultat.StockX.prixCible).toBe(195);
    expect(resultat.StockX.frais).toBeCloseTo(23.4, 1);
    expect(resultat.StockX.netVendeur).toBeCloseTo(171.6, 1);
    expect(resultat.StockX.marge).toBeCloseTo(21.6, 1);

    // Vinted: 195 - 9.75 (5%) = 185.25 net, marge = 35.25
    expect(resultat.Vinted.frais).toBeCloseTo(9.75, 1);
    expect(resultat.Vinted.marge).toBeCloseTo(35.25, 1);
  });

  it('gère les frais à 0%', () => {
    const resultat = calculerMetriquesPlateformes({
      prixMarche: 200,
      prixAchat: 150,
      autresCouts: 0,
      undercut: 0,
      fees: {
        Leboncoin: 0
      }
    });

    expect(resultat.Leboncoin.frais).toBe(0);
    expect(resultat.Leboncoin.netVendeur).toBe(200);
    expect(resultat.Leboncoin.marge).toBe(50);
  });

  it('inclut le taux de marge dans les résultats', () => {
    const resultat = calculerMetriquesPlateformes({
      prixMarche: 200,
      prixAchat: 150,
      autresCouts: 0,
      undercut: 0,
      fees: {
        StockX: 10
      }
    });

    expect(resultat.StockX.tauxMarge).toBeDefined();
    expect(typeof resultat.StockX.tauxMarge).toBe('number');
  });
});
