/**
 * Génère un identifiant unique
 * @returns {string} ID unique de 8 caractères
 */
export function uid() {
  return Math.random().toString(36).slice(2, 10);
}

/**
 * Retourne la date du jour au format ISO (YYYY-MM-DD)
 * @returns {string} Date du jour
 */
export function today() {
  return new Date().toISOString().slice(0, 10);
}

/**
 * Formate un nombre en devise française (2 décimales)
 * @param {number} n - Nombre à formater
 * @returns {string} Nombre formaté
 */
export function fmt(n) {
  return (n || 0).toLocaleString('fr-FR', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  });
}

/**
 * Valide un SKU au format MARQUE-MODELE
 * @param {string} sku - SKU à valider
 * @returns {boolean} True si valide
 */
export function isValidSKU(sku) {
  return /^[A-Z0-9]+\-[A-Z0-9]+/i.test(sku);
}

/**
 * Parse un SKU et retourne marque et modèle
 * @param {string} sku - SKU à parser
 * @returns {{marque: string, modele: string} | null}
 */
export function parseSKU(sku) {
  if (!isValidSKU(sku)) return null;
  const parts = sku.split('-');
  return {
    marque: parts[0],
    modele: parts[1]
  };
}
