import { describe, it, expect } from 'vitest';
import {
  validerArticle,
  validerVente,
  validerClient,
  sanitizeString
} from '../src/validation.js';

describe('Validation - validerArticle()', () => {
  it('valide un article correct', () => {
    const article = {
      nom: 'Air Force 1',
      categorie: 'sneakers_neuves',
      prixAchat: 100,
      prixVente: 150,
      quantite: 1
    };

    const resultat = validerArticle(article);
    expect(resultat.valid).toBe(true);
    expect(resultat.errors).toHaveLength(0);
  });

  it('rejette un article sans nom', () => {
    const article = {
      nom: '',
      categorie: 'sneakers_neuves'
    };

    const resultat = validerArticle(article);
    expect(resultat.valid).toBe(false);
    expect(resultat.errors).toContain('Le nom est requis');
  });

  it('rejette un article sans catégorie', () => {
    const article = {
      nom: 'Air Force 1',
      categorie: ''
    };

    const resultat = validerArticle(article);
    expect(resultat.valid).toBe(false);
    expect(resultat.errors).toContain('La catégorie est requise');
  });

  it('rejette un prix d\'achat négatif', () => {
    const article = {
      nom: 'Air Force 1',
      categorie: 'sneakers_neuves',
      prixAchat: -100
    };

    const resultat = validerArticle(article);
    expect(resultat.valid).toBe(false);
    expect(resultat.errors).toContain('Le prix d\'achat ne peut pas être négatif');
  });

  it('rejette un prix de vente négatif', () => {
    const article = {
      nom: 'Air Force 1',
      categorie: 'sneakers_neuves',
      prixVente: -150
    };

    const resultat = validerArticle(article);
    expect(resultat.valid).toBe(false);
    expect(resultat.errors).toContain('Le prix de vente ne peut pas être négatif');
  });

  it('rejette une quantité négative', () => {
    const article = {
      nom: 'Air Force 1',
      categorie: 'sneakers_neuves',
      quantite: -1
    };

    const resultat = validerArticle(article);
    expect(resultat.valid).toBe(false);
    expect(resultat.errors).toContain('La quantité ne peut pas être négative');
  });

  it('peut avoir plusieurs erreurs', () => {
    const article = {
      nom: '',
      categorie: '',
      prixAchat: -100
    };

    const resultat = validerArticle(article);
    expect(resultat.valid).toBe(false);
    expect(resultat.errors.length).toBeGreaterThan(1);
  });
});

describe('Validation - validerVente()', () => {
  it('valide une vente correcte', () => {
    const vente = {
      itemId: 'abc123',
      prixVente: 200,
      plateforme: 'StockX',
      fraisPlateforme: 24,
      fraisPort: 5
    };

    const resultat = validerVente(vente);
    expect(resultat.valid).toBe(true);
    expect(resultat.errors).toHaveLength(0);
  });

  it('rejette une vente sans itemId', () => {
    const vente = {
      prixVente: 200,
      plateforme: 'StockX'
    };

    const resultat = validerVente(vente);
    expect(resultat.valid).toBe(false);
    expect(resultat.errors).toContain('L\'ID de l\'article est requis');
  });

  it('rejette une vente avec prix <= 0', () => {
    const vente = {
      itemId: 'abc123',
      prixVente: 0,
      plateforme: 'StockX'
    };

    const resultat = validerVente(vente);
    expect(resultat.valid).toBe(false);
    expect(resultat.errors).toContain('Le prix de vente doit être supérieur à 0');
  });

  it('rejette une vente sans plateforme', () => {
    const vente = {
      itemId: 'abc123',
      prixVente: 200,
      plateforme: ''
    };

    const resultat = validerVente(vente);
    expect(resultat.valid).toBe(false);
    expect(resultat.errors).toContain('La plateforme est requise');
  });

  it('rejette des frais négatifs', () => {
    const vente = {
      itemId: 'abc123',
      prixVente: 200,
      plateforme: 'StockX',
      fraisPlateforme: -10
    };

    const resultat = validerVente(vente);
    expect(resultat.valid).toBe(false);
    expect(resultat.errors).toContain('Les frais de plateforme ne peuvent pas être négatifs');
  });

  it('rejette des frais de port négatifs', () => {
    const vente = {
      itemId: 'abc123',
      prixVente: 200,
      plateforme: 'StockX',
      fraisPort: -5
    };

    const resultat = validerVente(vente);
    expect(resultat.valid).toBe(false);
    expect(resultat.errors).toContain('Les frais de port ne peuvent pas être négatifs');
  });
});

describe('Validation - validerClient()', () => {
  it('valide un client correct', () => {
    const client = {
      ref: 'REF-ABC123',
      nom: 'Jean Dupont',
      codes: [{ code: 'PROMO10', utilise: false }]
    };

    const resultat = validerClient(client);
    expect(resultat.valid).toBe(true);
    expect(resultat.errors).toHaveLength(0);
  });

  it('rejette un client sans référence', () => {
    const client = {
      ref: '',
      codes: []
    };

    const resultat = validerClient(client);
    expect(resultat.valid).toBe(false);
    expect(resultat.errors).toContain('La référence est requise');
  });

  it('rejette un client sans tableau de codes', () => {
    const client = {
      ref: 'REF-ABC123'
    };

    const resultat = validerClient(client);
    expect(resultat.valid).toBe(false);
    expect(resultat.errors).toContain('Les codes doivent être un tableau');
  });

  it('rejette un client avec codes non-tableau', () => {
    const client = {
      ref: 'REF-ABC123',
      codes: 'pas un tableau'
    };

    const resultat = validerClient(client);
    expect(resultat.valid).toBe(false);
  });
});

describe('Validation - sanitizeString()', () => {
  it('échappe les caractères HTML', () => {
    expect(sanitizeString('<script>alert("XSS")</script>'))
      .toBe('&lt;script&gt;alert(&quot;XSS&quot;)&lt;&#x2F;script&gt;');
  });

  it('échappe les guillemets', () => {
    expect(sanitizeString('Test "quoted" text'))
      .toBe('Test &quot;quoted&quot; text');
  });

  it('échappe les apostrophes', () => {
    expect(sanitizeString("It's a test"))
      .toBe('It&#x27;s a test');
  });

  it('échappe les slashes', () => {
    expect(sanitizeString('path/to/file'))
      .toBe('path&#x2F;to&#x2F;file');
  });

  it('gère les chaînes vides', () => {
    expect(sanitizeString('')).toBe('');
  });

  it('gère les valeurs non-string', () => {
    expect(sanitizeString(null)).toBe('');
    expect(sanitizeString(undefined)).toBe('');
    expect(sanitizeString(123)).toBe('');
  });

  it('préserve les caractères normaux', () => {
    expect(sanitizeString('Hello World 123'))
      .toBe('Hello World 123');
  });
});
