import { describe, it, expect } from 'vitest';
import { uid, today, fmt, isValidSKU, parseSKU } from '../src/utils.js';

describe('Utils - uid()', () => {
  it('génère un ID unique de 8 caractères', () => {
    const id = uid();
    expect(id).toBeDefined();
    expect(id.length).toBe(8);
  });

  it('génère des IDs différents', () => {
    const id1 = uid();
    const id2 = uid();
    expect(id1).not.toBe(id2);
  });

  it('génère des IDs alphanumériques', () => {
    const id = uid();
    expect(id).toMatch(/^[a-z0-9]+$/);
  });
});

describe('Utils - today()', () => {
  it('retourne la date au format YYYY-MM-DD', () => {
    const date = today();
    expect(date).toMatch(/^\d{4}-\d{2}-\d{2}$/);
  });

  it('retourne la date du jour', () => {
    const date = today();
    const expected = new Date().toISOString().slice(0, 10);
    expect(date).toBe(expected);
  });
});

describe('Utils - fmt()', () => {
  it('formate un nombre avec 2 décimales', () => {
    expect(fmt(100)).toBe('100,00');
    expect(fmt(99.99)).toBe('99,99');
    expect(fmt(1234.5)).toBe('1\u202f234,50');
  });

  it('gère les nombres négatifs', () => {
    expect(fmt(-50.25)).toBe('-50,25');
  });

  it('gère 0 et null', () => {
    expect(fmt(0)).toBe('0,00');
    expect(fmt(null)).toBe('0,00');
    expect(fmt(undefined)).toBe('0,00');
  });

  it('formate les grands nombres avec espaces', () => {
    expect(fmt(1000000)).toBe('1\u202f000\u202f000,00');
  });
});

describe('Utils - isValidSKU()', () => {
  it('valide un SKU correct', () => {
    expect(isValidSKU('DD1391-100')).toBe(true);
    expect(isValidSKU('CW2288-111')).toBe(true);
    expect(isValidSKU('NIKE-AIR')).toBe(true);
  });

  it('rejette un SKU incorrect', () => {
    expect(isValidSKU('INVALIDE')).toBe(false);
    expect(isValidSKU('NODASH')).toBe(false);
    expect(isValidSKU('')).toBe(false);
  });
});

describe('Utils - parseSKU()', () => {
  it('parse un SKU valide', () => {
    const result = parseSKU('DD1391-100');
    expect(result).toEqual({
      marque: 'DD1391',
      modele: '100'
    });
  });

  it('retourne null pour un SKU invalide', () => {
    expect(parseSKU('INVALIDE')).toBeNull();
    expect(parseSKU('')).toBeNull();
  });

  it('parse un SKU avec plusieurs tirets', () => {
    const result = parseSKU('NIKE-AIR-FORCE');
    expect(result).toEqual({
      marque: 'NIKE',
      modele: 'AIR'
    });
  });
});
