/**
 * Calcule la quantité totale en stock
 * @param {Array} stock - Tableau des articles
 * @returns {number} Quantité totale
 */
export function calculerQuantiteTotale(stock = []) {
  return stock.reduce((acc, item) => acc + (+item.quantite || 0), 0);
}

/**
 * Calcule la valeur totale investie
 * @param {Array} stock - Tableau des articles
 * @returns {number} Valeur totale d'achat
 */
export function calculerValeurInvestie(stock = []) {
  return stock.reduce((acc, item) => {
    const quantite = item.quantite !== undefined ? +item.quantite : 1;
    return acc + (+item.prixAchat || 0) * quantite;
  }, 0);
}

/**
 * Calcule la valeur estimée du stock
 * @param {Array} stock - Tableau des articles
 * @returns {number} Valeur estimée de vente
 */
export function calculerValeurEstimee(stock = []) {
  return stock.reduce((acc, item) => {
    const quantite = item.quantite !== undefined ? +item.quantite : 1;
    return acc + (+item.prixVente || 0) * quantite;
  }, 0);
}

/**
 * Calcule le profit potentiel
 * @param {Array} stock - Tableau des articles
 * @returns {number} Profit potentiel
 */
export function calculerProfitPotentiel(stock = []) {
  return calculerValeurEstimee(stock) - calculerValeurInvestie(stock);
}

/**
 * Filtre le stock par condition
 * @param {Array} stock - Tableau des articles
 * @param {string} condition - 'Neuf' ou 'Occasion'
 * @returns {Array} Articles filtrés
 */
export function filtrerParCondition(stock = [], condition) {
  return stock.filter(item => item.condition === condition);
}

/**
 * Calcule les statistiques de ventes
 * @param {Array} ventes - Tableau des ventes
 * @returns {Object} Statistiques
 */
export function calculerStatsVentes(ventes = []) {
  const totalVentes = ventes.length;
  const chiffreAffaires = ventes.reduce((acc, v) => acc + (+v.prixVente || 0), 0);
  const profitTotal = ventes.reduce((acc, v) => acc + (+v.marge || 0), 0);
  const tauxMarge = chiffreAffaires > 0
    ? Math.round((profitTotal / chiffreAffaires) * 100)
    : 0;

  return {
    totalVentes,
    chiffreAffaires,
    profitTotal,
    tauxMarge
  };
}

/**
 * Trouve les top performers (ventes avec meilleures marges)
 * @param {Array} ventes - Tableau des ventes
 * @param {Array} stock - Tableau du stock
 * @param {number} limit - Nombre de résultats
 * @returns {Array} Top performers
 */
export function trouverTopPerformers(ventes = [], stock = [], limit = 5) {
  const ventesAvecArticles = ventes
    .map(vente => {
      const article = stock.find(item => item.id === vente.itemId);
      return article ? { vente, article } : null;
    })
    .filter(x => x !== null)
    .sort((a, b) => (+b.vente.marge || 0) - (+a.vente.marge || 0))
    .slice(0, limit);

  return ventesAvecArticles;
}

/**
 * Groupe les ventes par mois
 * @param {Array} ventes - Tableau des ventes
 * @returns {Object} Ventes groupées par mois (YYYY-MM)
 */
export function grouperParMois(ventes = []) {
  const grouped = {};

  ventes.forEach(vente => {
    const mois = (vente.date || '').slice(0, 7) || new Date().toISOString().slice(0, 7);
    if (!grouped[mois]) {
      grouped[mois] = [];
    }
    grouped[mois].push(vente);
  });

  return grouped;
}

/**
 * Compte les articles par marque
 * @param {Array} stock - Tableau du stock
 * @returns {Object} Nombre d'articles par marque
 */
export function compterParMarque(stock = []) {
  const counts = {};

  stock.forEach(item => {
    const marque = item.marque || 'Autre';
    counts[marque] = (counts[marque] || 0) + (+item.quantite || 0);
  });

  return counts;
}
