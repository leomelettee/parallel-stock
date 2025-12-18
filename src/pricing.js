/**
 * Calcule les frais de plateforme
 * @param {number} prixVente - Prix de vente
 * @param {number} tauxFrais - Taux de frais en %
 * @returns {number} Montant des frais
 */
export function calculerFraisPlateforme(prixVente, tauxFrais) {
  return prixVente * (tauxFrais / 100);
}

/**
 * Calcule la marge nette d'une vente
 * @param {Object} params - Paramètres de calcul
 * @param {number} params.prixVente - Prix de vente
 * @param {number} params.prixAchat - Prix d'achat
 * @param {number} params.tauxFrais - Taux de frais en %
 * @param {number} params.fraisPort - Frais de port
 * @returns {number} Marge nette
 */
export function calculerMarge({ prixVente, prixAchat, tauxFrais = 0, fraisPort = 0 }) {
  const fraisPlateforme = calculerFraisPlateforme(prixVente, tauxFrais);
  return prixVente - fraisPlateforme - fraisPort - prixAchat;
}

/**
 * Calcule le taux de marge en pourcentage
 * @param {number} marge - Marge nette
 * @param {number} prixVente - Prix de vente
 * @returns {number} Taux de marge en %
 */
export function calculerTauxMarge(marge, prixVente) {
  if (prixVente === 0) return 0;
  return (marge / prixVente) * 100;
}

/**
 * Calcule le prix de vente optimal après undercut
 * @param {number} prixMarche - Prix du marché
 * @param {number} undercut - Montant d'undercut
 * @returns {number} Prix de vente optimal
 */
export function calculerPrixOptimal(prixMarche, undercut = 0) {
  return Math.max(0, prixMarche - undercut);
}

/**
 * Calcule les métriques de pricing pour toutes les plateformes
 * @param {Object} params - Paramètres
 * @param {number} params.prixMarche - Prix du marché
 * @param {number} params.prixAchat - Prix d'achat
 * @param {number} params.autresCouts - Autres coûts
 * @param {number} params.undercut - Undercut
 * @param {Object} params.fees - Objet {plateforme: taux%}
 * @returns {Object} Métriques par plateforme
 */
export function calculerMetriquesPlateformes({ prixMarche, prixAchat, autresCouts = 0, undercut = 0, fees = {} }) {
  const prixCible = calculerPrixOptimal(prixMarche, undercut);
  const resultats = {};

  Object.keys(fees).forEach(plateforme => {
    const tauxFrais = fees[plateforme];
    const frais = calculerFraisPlateforme(prixCible, tauxFrais);
    const netVendeur = prixCible - frais;
    const marge = netVendeur - prixAchat - autresCouts;

    resultats[plateforme] = {
      prixCible,
      frais,
      netVendeur,
      marge,
      tauxMarge: calculerTauxMarge(marge, prixCible)
    };
  });

  return resultats;
}
