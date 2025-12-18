/**
 * Valide un article avant ajout au stock
 * @param {Object} article - Article à valider
 * @returns {{valid: boolean, errors: Array<string>}}
 */
export function validerArticle(article) {
  const errors = [];

  if (!article.nom || article.nom.trim() === '') {
    errors.push('Le nom est requis');
  }

  if (!article.categorie || article.categorie.trim() === '') {
    errors.push('La catégorie est requise');
  }

  if (article.prixAchat !== undefined && article.prixAchat < 0) {
    errors.push('Le prix d\'achat ne peut pas être négatif');
  }

  if (article.prixVente !== undefined && article.prixVente < 0) {
    errors.push('Le prix de vente ne peut pas être négatif');
  }

  if (article.quantite !== undefined && article.quantite < 0) {
    errors.push('La quantité ne peut pas être négative');
  }

  return {
    valid: errors.length === 0,
    errors
  };
}

/**
 * Valide une vente
 * @param {Object} vente - Vente à valider
 * @returns {{valid: boolean, errors: Array<string>}}
 */
export function validerVente(vente) {
  const errors = [];

  if (!vente.itemId) {
    errors.push('L\'ID de l\'article est requis');
  }

  if (!vente.prixVente || vente.prixVente <= 0) {
    errors.push('Le prix de vente doit être supérieur à 0');
  }

  if (!vente.plateforme || vente.plateforme.trim() === '') {
    errors.push('La plateforme est requise');
  }

  if (vente.fraisPlateforme !== undefined && vente.fraisPlateforme < 0) {
    errors.push('Les frais de plateforme ne peuvent pas être négatifs');
  }

  if (vente.fraisPort !== undefined && vente.fraisPort < 0) {
    errors.push('Les frais de port ne peuvent pas être négatifs');
  }

  return {
    valid: errors.length === 0,
    errors
  };
}

/**
 * Valide un client
 * @param {Object} client - Client à valider
 * @returns {{valid: boolean, errors: Array<string>}}
 */
export function validerClient(client) {
  const errors = [];

  if (!client.ref || client.ref.trim() === '') {
    errors.push('La référence est requise');
  }

  if (!client.codes || !Array.isArray(client.codes)) {
    errors.push('Les codes doivent être un tableau');
  }

  return {
    valid: errors.length === 0,
    errors
  };
}

/**
 * Sanitize une chaîne de caractères (évite XSS)
 * @param {string} str - Chaîne à nettoyer
 * @returns {string} Chaîne nettoyée
 */
export function sanitizeString(str) {
  if (typeof str !== 'string') return '';
  return str
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#x27;')
    .replace(/\//g, '&#x2F;');
}
