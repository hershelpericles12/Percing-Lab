/* =====================================================================
   CONFIGURATION LÉGALE — Piercing LAB

   C'est le SEUL fichier à compléter pour : les pages légales
   (mentions-legales.html, confidentialite.html, conditions.html),
   le formulaire de rendez-vous (seuil d'âge, version de la politique)
   et l'avertissement affiché dans l'espace admin.

   Écris l'information entre les guillemets : 'comme ceci'.
   Un champ vide n'affiche rien sur le site. Les champs obligatoires
   (liste REQUIRED en bas) sont signalés dans l'espace admin.
   Contrôle avant mise en ligne (terminal, dans le dossier du site) :
       node -e "global.window={};require('./legal-config.js');const c=window.KS_CONFIG;const m=c.REQUIRED.filter(([k])=>!c[k]);console.log(m.length?'Manquants : '+m.map(x=>x[1]).join(', '):'Tout est rempli')"

   Les textes des pages sont des MODÈLES : à faire valider par un
   juriste local avant publication.
   ===================================================================== */
window.KS_CONFIG = {
  // --- Éditeur du site ---
  nomCommercial: 'Piercing LAB',
  raisonSociale: '',          // nom ou raison sociale
  statut: '',                 // ex. entreprise individuelle, SARL…
  adresse: '',
  email: '',
  telephone: '+229 01 53 38 41 18',        // à confirmer
  telephoneLien: '+2290153384118',
  whatsapp: '2290153384118',               // chiffres seulement (bouton WhatsApp des pages légales)
  ifu: '',
  rccm: '',
  responsablePublication: '',

  // --- Hébergement (vérifie l'adresse de l'hébergeur avant publication) ---
  hebergeur: {
    nom: 'GitHub Pages (GitHub, Inc.)',
    adresse: '88 Colin P. Kelly Jr. Street, San Francisco, CA 94107, États-Unis',
    site: 'https://pages.github.com'
  },

  // --- Services tiers utilisés par le site ---
  services: [
    { nom: 'Firebase (Google LLC)', usage: 'base de données du catalogue et des réglages du site ; chargement des scripts du site',
      usageFormulaire: 'base de données des demandes de rendez-vous, du catalogue et des réglages du site ; chargement des scripts du site' },
    { nom: 'Cloudinary', usage: 'hébergement et diffusion des photos du site (bijoux, équipe)' },
    { nom: 'WhatsApp (groupe Meta)', usage: 'messagerie utilisée à votre initiative pour commander un bijou ou échanger avec le studio' }
  ],

  // --- Réseaux sociaux (affichés dans le menu seulement s'ils sont renseignés ; adresses en https) ---
  reseaux: { instagram: '', facebook: '', tiktok: '' },

  // --- Formulaire de rendez-vous ---
  // false : rendez-vous par WhatsApp uniquement. true : réactive le formulaire du site
  // (à faire seulement quand la formalité APDP est réglée ; changer aussi policyVersion).
  formulaireRdv: false,
  seuilAge: 18,                            // âge minimum de la déclaration
  policyVersion: '1.3',                    // à changer quand la politique de confidentialité change
  dateMiseAJour: '31 décembre 2026',          // date de la dernière mise à jour des pages légales

  // --- Données personnelles ---
  dureeConservationMois: 12,               // à valider ; doit rester cohérente avec la purge de l'admin

  // --- Conditions de vente et de rendez-vous : décisions de la gérante ---
  paiement: '',               // modes et moment du paiement, acompte éventuel
  livraison: '',              // zones, délais, frais
  retours: '',                // retours, échanges, remboursements
  reclamations: '',           // comment et sous quel délai réclamer
  annulationRdv: '',          // règles d'annulation d'un rendez-vous
  reportRdv: '',              // règles de report d'un rendez-vous
  regleMineurs: '',           // règle applicable aux mineurs (décision de la gérante)
  promoConditions: '',                     // conditions d'une promotion (section masquée si vide)
  juridiction: '',             // tribunal ou juridiction compétente

  // --- Champs obligatoires avant la mise en ligne : [clé, libellé pour la gérante] ---
  REQUIRED: [
    ['raisonSociale', 'Nom complet ou raison sociale'],
    ['statut', 'Statut (entreprise individuelle, SARL…)'],
    ['adresse', 'Adresse du studio'],
    ['email', 'Adresse email de contact'],
    ['ifu', 'Numéro IFU'],
    ['rccm', 'Numéro RCCM'],
    ['responsablePublication', 'Nom du responsable de la publication'],
    ['paiement', 'Modes et moment du paiement, acompte éventuel'],
    ['livraison', 'Livraison : zones, délais, frais'],
    ['retours', 'Retours, échanges et remboursements'],
    ['reclamations', 'Réclamations : comment et sous quel délai'],
    ['annulationRdv', "Règles d'annulation d'un rendez-vous"],
    ['reportRdv', "Règles de report d'un rendez-vous"],
    ['regleMineurs', 'Règle applicable aux mineurs'],
    ['juridiction', 'Juridiction compétente']
  ]
};
