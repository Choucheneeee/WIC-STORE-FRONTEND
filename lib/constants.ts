export const SECTIONS = [
  {
    id: 'template',
    icon: '🎨',
    label: 'Template',
    color: '#FF6B6B',
    actions: [
      { id: 'change-template', icon: '🖼️', label: 'Changer de thème', desc: 'Choisir un nouveau template' },
      { id: 'colors',          icon: '🎨', label: 'Couleurs',         desc: 'Palette primaire & secondaire' },
      { id: 'fonts',           icon: '🔤', label: 'Typographie',      desc: 'Polices pour titres et texte' },
      { id: 'layout',          icon: '⬜', label: 'Mise en page',     desc: 'Afficher / masquer des sections' },
    ],
  },
  {
    id: 'store-info',
    icon: '🏪',
    label: 'Boutique',
    color: '#1A4D8C',
    actions: [
      { id: 'edit-profile',    icon: '✏️', label: 'Profil & Infos',   desc: 'Nom, slogan, téléphone, adresse' },
      { id: 'logo-cover',      icon: '🖼️', label: 'Logo & Visuels',   desc: 'Logo, hero image, cover photo' },
      { id: 'opening-hours',   icon: '🕐', label: 'Horaires',         desc: "Jours ouvrés, heures d'ouverture" },
      { id: 'social-links',    icon: '🔗', label: 'Réseaux Sociaux',  desc: 'Instagram, Facebook, TikTok…' },
      { id: 'location',        icon: '📍', label: 'Localisation',     desc: 'Carte, latitude, longitude' },
    ],
  },
  {
    id: 'domain',
    icon: '🌐',
    label: 'Domaine & Hébergement',
    color: '#0E7490',
    actions: [
      { id: 'subdomain',      icon: '🏷️', label: 'Sous-domaine',        desc: 'maboutique.wicstore.tn' },
      { id: 'custom-domain',  icon: '🔗', label: 'Domaine personnalisé', desc: 'www.moncommerce.com' },
      { id: 'ssl',            icon: '🔒', label: 'Certificat SSL',       desc: 'Activer HTTPS automatique' },
      { id: 'performance',    icon: '⚡', label: 'Performance',          desc: 'Cache, compression, CDN' },
    ],
  },
  {
    id: 'products',
    icon: '🛍️',
    label: 'Produits',
    color: '#10B981',
    actions: [
      { id: 'list-products',  icon: '📋', label: 'Liste des produits', desc: 'Voir, modifier, supprimer' },
      { id: 'add-product',    icon: '➕', label: 'Ajouter un produit', desc: 'Nom, prix, images, stock' },
      { id: 'categories',     icon: '🏷️', label: 'Catégories',         desc: 'Gérer les familles de produits' },
      { id: 'promotions',     icon: '🎁', label: 'Promotions',         desc: 'Soldes, codes promo' },
    ],
  },
  {
    id: 'members',
    icon: '👥',
    label: 'Membres',
    color: '#8B5CF6',
    actions: [
      { id: 'list-members',   icon: '👤', label: 'Liste des membres',   desc: 'Voir tous les employés' },
      { id: 'add-member',     icon: '➕', label: 'Ajouter un membre',    desc: 'Inviter par email, définir un rôle' },
      { id: 'roles',          icon: '🔑', label: 'Rôles & permissions', desc: 'Admin, éditeur, simple utilisateur' },
      { id: 'invitations',    icon: '📧', label: 'Invitations',         desc: 'Suivi des invitations envoyées' },
    ],
  },
];