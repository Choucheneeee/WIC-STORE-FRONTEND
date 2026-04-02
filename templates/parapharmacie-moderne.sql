-- SQL INSERT for Parapharmacy Template
-- This template creates a modern, chic vitrine for parapharmacies

INSERT INTO templates (
  id,
  name,
  display_name,
  description,
  category_id,
  template_key,
  price,
  is_premium,
  is_featured,
  is_active,
  preview_image,
  json_config,
  demo_data,
  version,
  author,
  tags,
  features
) VALUES (
  UUID(),
  'parapharmacie-moderne',
  'Parapharmacie Moderne',
  'Template chic et moderne pour parapharmacies avec vitrine produits, catégories et témoignages',
  (SELECT id FROM template_categories WHERE slug = 'sante-beaute' LIMIT 1),
  'parapharmacie',
  0.00,
  false,
  true,
  true,
  '/templates/parapharmacie/moderne.jpg',
  '{
    "pages": {
      "home": {
        "sections": [
          {
            "type": "HeroParapharma",
            "props": {
              "badge": "{{store.badge}}",
              "title": "{{hero.title}}",
              "subtitle": "{{hero.subtitle}}",
              "description": "{{hero.description}}",
              "products": "{{hero_products}}",
              "primaryButtonText": "{{hero.primary_button}}",
              "secondaryButtonText": "{{hero.secondary_button}}",
              "stats": "{{hero.stats}}"
            }
          },
          {
            "type": "TrustBar",
            "props": {
              "benefits": "{{trust_benefits}}"
            }
          },
          {
            "type": "CategoriesSection",
            "props": {
              "title": "{{categories.title}}",
              "subtitle": "{{categories.subtitle}}",
              "categories": "{{categories.items}}"
            }
          },
          {
            "type": "ProductsSection",
            "props": {
              "title": "{{products.title}}",
              "subtitle": "{{products.subtitle}}",
              "viewAllText": "{{products.view_all}}",
              "products": "{{featured_products}}"
            }
          },
          {
            "type": "TestimonialsParapharma",
            "props": {
              "title": "{{testimonials.title}}",
              "subtitle": "{{testimonials.subtitle}}",
              "testimonials": "{{testimonials.items}}"
            }
          },
          {
            "type": "CTASection",
            "props": {
              "title": "{{cta.title}}",
              "subtitle": "{{cta.subtitle}}",
              "buttonText": "{{cta.button}}",
              "placeholder": "{{cta.placeholder}}",
              "trustIndicators": "{{cta.trust_indicators}}"
            }
          },
          {
            "type": "ParapharmaFooter",
            "props": {
              "brandName": "{{store.name}}",
              "tagline": "{{store.tagline}}",
              "description": "{{footer.description}}",
              "socialLinks": "{{footer.social_links}}",
              "contactInfo": "{{store.contact}}",
              "productLinks": "{{footer.product_links}}",
              "serviceLinks": "{{footer.service_links}}"
            }
          }
        ]
      }
    },
    "styles": [],
    "metadata": {
      "name": "Parapharmacie Moderne",
      "version": "1.0"
    },
    "settings": {
      "colors": {
        "primary": "#3B82F6",
        "secondary": "#8B5CF6"
      }
    },
    "components": [
      "HeroParapharma",
      "TrustBar",
      "CategoriesSection",
      "ProductsSection",
      "TestimonialsParapharma",
      "CTASection",
      "ParapharmaFooter"
    ]
  }',
  '{
    "store": {
      "name": "ParaPharma",
      "tagline": "Premium",
      "badge": "Nouvelle Collection 2024",
      "phone": "01 23 45 67 89",
      "email": "contact@parapharma.fr",
      "address": "123 Rue de Paris, 75001",
      "hours": "Lun-Sam: 9h-19h",
      "contact": {
        "phone": "01 23 45 67 89",
        "email": "contact@parapharma.fr",
        "address": "123 Rue de Paris, 75001",
        "hours": "Lun-Sam: 9h-19h"
      }
    },
    "hero": {
      "title": "Votre bien-être,",
      "subtitle": "notre priorité",
      "description": "Découvrez notre sélection exclusive de produits parapharmaceutiques haut de gamme, soigneusement choisis pour votre santé et votre beauté.",
      "primary_button": "Découvrir nos produits",
      "secondary_button": "Nos services",
      "stats": [
        { "value": "15K+", "label": "Clients" },
        { "value": "500+", "label": "Produits" },
        { "value": "4.9", "label": "Note moyenne" }
      ]
    },
    "hero_products": [
      {
        "name": "Sérum Anti-âge Élixir",
        "subtitle": "Régénération cellulaire",
        "price": "89,90€",
        "image": "bg-gradient-to-br from-rose-100 to-pink-200"
      },
      {
        "name": "Vitamine D3 Pure",
        "subtitle": "Bien-être quotidien",
        "price": "24,90€",
        "image": "bg-gradient-to-br from-blue-100 to-cyan-200"
      },
      {
        "name": "Crème Hydratante Luxe",
        "subtitle": "Hydratation 24H",
        "price": "45,90€",
        "image": "bg-gradient-to-br from-amber-100 to-orange-200"
      }
    ],
    "trust_benefits": [
      { "icon": "Shield", "title": "Authentique", "description": "Produits certifiés" },
      { "icon": "Truck", "title": "Express", "description": "Livraison 24H" },
      { "icon": "Users", "title": "Conseils", "description": "Experts diplômés" },
      { "icon": "Award", "title": "Qualité", "description": "Sélection premium" }
    ],
    "categories": {
      "title": "Nos Catégories",
      "subtitle": "Explorez notre gamme complète de produits pour chaque besoin",
      "items": [
        { "name": "Soins Visage", "count": "124 produits", "icon": "Sparkles", "color": "rose-pink" },
        { "name": "Compléments", "count": "89 produits", "icon": "Leaf", "color": "emerald-green" },
        { "name": "Hygiène", "count": "67 produits", "icon": "Droplet", "color": "cyan-blue" },
        { "name": "Solaire", "count": "34 produits", "icon": "Sun", "color": "amber-orange" }
      ]
    },
    "products": {
      "title": "Nos Coups de Cœur",
      "subtitle": "Une sélection rigoureuse de nos produits les plus appréciés par nos clients",
      "view_all": "Voir tous les produits"
    },
    "featured_products": [
      {
        "id": 1,
        "name": "Crème Régénérante Nuit",
        "brand": "DermaScience",
        "price": 89.90,
        "originalPrice": 129.90,
        "rating": 4.9,
        "reviews": 456,
        "badge": "Best-Seller",
        "description": "Formule exclusive avec acide hyaluronique et rétinol pour une peau visiblement plus jeune."
      },
      {
        "id": 2,
        "name": "Complexe Vitamine B12",
        "brand": "NutriVital",
        "price": 34.90,
        "originalPrice": 49.90,
        "rating": 4.8,
        "reviews": 892,
        "badge": "Nouveau",
        "description": "Boostez votre énergie et votre système immunitaire avec notre formule haute absorption."
      },
      {
        "id": 3,
        "name": "Huile Sensorielle Bébé",
        "brand": "MamanSoin",
        "price": 28.90,
        "originalPrice": 38.90,
        "rating": 4.9,
        "reviews": 234,
        "badge": "Bio",
        "description": "100% naturelle, cette huile nourrissante protège la peau délicate de bébé."
      },
      {
        "id": 4,
        "name": "Déodorant Minéral",
        "brand": "PureNature",
        "price": 18.90,
        "originalPrice": 24.90,
        "rating": 4.7,
        "reviews": 567,
        "badge": "Éco",
        "description": "Protection efficace sans aluminium, respectueuse de votre peau et de votre environnement."
      }
    ],
    "testimonials": {
      "title": "Ils nous font confiance",
      "subtitle": "Découvrez ce que nos clients disent de nous",
      "items": [
        {
          "name": "Sophie Martin",
          "role": "Cliente fidèle",
          "text": "Des produits d'exception et un service irréprochable. Je ne fais confiance qu'à eux pour ma santé.",
          "rating": 5
        },
        {
          "name": "Dr. Thomas Bernard",
          "role": "Médecin généraliste",
          "text": "Je recommande souvent cette parapharmacie à mes patients. La qualité est toujours au rendez-vous.",
          "rating": 5
        },
        {
          "name": "Marie Dubois",
          "role": "Maman de 3 enfants",
          "text": "Enfin une parapharmacie où je trouve tout ce dont ma famille a besoin, avec des conseils avisés.",
          "rating": 5
        }
      ]
    },
    "cta": {
      "title": "Rejoignez notre communauté",
      "subtitle": "Inscrivez-vous pour recevoir nos offres exclusives et nos conseils santé",
      "button": "S'inscrire",
      "placeholder": "Votre email",
      "trust_indicators": ["Paiement sécurisé", "Livraison gratuite", "Service client 24/7"]
    },
    "footer": {
      "description": "Votre parapharmacie de confiance pour tous vos besoins santé et bien-être depuis 2014.",
      "social_links": [
        { "name": "Facebook", "url": "#" },
        { "name": "Instagram", "url": "#" },
        { "name": "Twitter", "url": "#" }
      ],
      "product_links": ["Soins Visage", "Compléments", "Hygiène", "Bébé", "Solaire"],
      "service_links": ["Nous Contacter", "FAQ", "Livraison", "Retours", "Mentions légales"]
    }
  }',
  '1.0.0',
  'WIC-STORE',
  '["moderne","parapharmacie","sante","beaute"]',
  '["vitrine-produits","categories","temoignages","newsletter"]'
);
