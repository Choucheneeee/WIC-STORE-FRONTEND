# Guide d'ajout d'un nouveau template dans WIC‑STORE

Ce document explique comment ajouter un nouveau template de site web dans la plateforme WIC‑STORE. Un template est constitué de composants React et d’une configuration JSON qui décrit la structure des pages. Suivez les étapes ci-dessous pour intégrer un template depuis zéro, quelle que soit sa catégorie (restaurant, café, boutique, etc.).

---

## 1. Préparation du template source

Récupérez le template HTML/CSS que vous souhaitez intégrer. Vous pouvez :

- Télécharger un template depuis un site comme ThemeForest ou utiliser un design existant.
- Créer votre propre design en HTML/CSS.

Assurez-vous que le template contient :

- Un fichier HTML principal (souvent `index.html`)
- Des fichiers CSS (dans un dossier `css` ou `dist`)
- Éventuellement des fichiers JavaScript (pour les carrousels, animations, etc.)
- Des images (dans un dossier `images` ou `assets`)

> **Important** : Le template doit être responsive et utiliser des classes CSS claires pour faciliter la découpe en composants.

---

## 2. Analyse et découpage en sections

Ouvrez le fichier HTML principal et identifiez les grandes sections de la page d’accueil (et éventuellement des autres pages). Exemple de découpage classique :

- **TopBar** : barre d’informations (email, téléphone, langue)
- **Header** : logo, menu de navigation, bouton d’action
- **HeroSlider** : carrousel d’images avec titre et appel à l’action
- **AboutSection** : présentation du commerce
- **MenuSection** : affichage du menu / des produits
- **GallerySection** : galerie d’images
- **TestimonialsSection** : avis clients
- **ContactSection** : formulaire de contact et carte
- **Footer** : pied de page

Notez les classes CSS utilisées pour chaque section. Vous les réutiliserez dans les composants React.

---

## 3. Création des composants React

Dans le projet Next.js, créez un nouveau dossier pour le template dans `components/templates/sections/`. Pour chaque section identifiée, créez un fichier `<NomSection>.tsx`.

### Exemple de structure de composant (HeroSlider)

```tsx
'use client';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination, Autoplay } from 'swiper/modules';
import Image from 'next/image';
import 'swiper/css';
import 'swiper/css/pagination';

interface Slide {
  image: string;
  title: string;
  subtitle: string;
  ctaText?: string;
  ctaLink?: string;
}

interface HeroSliderProps {
  slides: Slide[];
}

export default function HeroSlider({ slides }: HeroSliderProps) {
  return (
    <Swiper
      modules={[Pagination, Autoplay]}
      pagination={{ clickable: true }}
      autoplay={{ delay: 5000 }}
      loop
      className="mySwiper"
    >
      {slides.map((slide, idx) => (
        <SwiperSlide key={idx}>
          <div className="overlay">
            <Image src={slide.image} alt="" width={1920} height={800} />
          </div>
          <div className="container">
            <div className="box-slider">
              <h2 className="title">{slide.title}</h2>
              <p className="sub-title">{slide.subtitle}</p>
              <a href={slide.ctaLink} className="tf-button style2">
                {slide.ctaText}
              </a>
            </div>
          </div>
        </SwiperSlide>
      ))}
    </Swiper>
  );
}
```

> **Conseil** : Utilisez les mêmes classes CSS que le template original. Si le template utilise des classes spécifiques (ex: `tf-button`, `top-bar`), conservez-les.

### Export des composants

Dans `components/templates/sections/index.ts`, exportez tous les composants créés :

```ts
export { default as TopBar } from './TopBar';
export { default as Header } from './Header';
export { default as HeroSlider } from './HeroSlider';
// ... tous les autres
```

---

## 4. Création du fichier de configuration JSON

Le fichier JSON décrit l’agencement des sections pour chaque page. Il sera stocké dans la base de données (colonne `json_config` de la table `templates`).

### Structure de base

```json
{
  "metadata": {
    "name": "Nom du template",
    "version": "1.0"
  },
  "pages": {
    "home": {
      "sections": [
        {
          "type": "TopBar",
          "props": {
            "email": "{{store.email}}",
            "address": "{{store.address}}"
          }
        },
        {
          "type": "Header",
          "props": {
            "logoUrl": "{{store.logo_url}}"
          }
        },
        {
          "type": "HeroSlider",
          "props": {
            "slides": "{{hero_slides}}"
          }
        }
        // ... autres sections
      ]
    }
    // Vous pouvez ajouter d'autres pages : about, contact, menu, etc.
  },
  "components": [
    "TopBar",
    "Header",
    "HeroSlider",
    // ... liste de tous les composants utilisés
  ],
  "settings": {
    "colors": {
      "primary": "#E07A5F",
      "secondary": "#3D405B"
    }
  }
}
```

### Variables dynamiques

Les valeurs entre doubles accolades (`{{...}}`) seront remplacées par les données réelles du commerce (provenant de la table `stores` ou de `sites.content`). Les noms des variables doivent correspondre à ceux fournis par l’API ou par les données de démonstration.

Exemples de variables courantes :

- `{{store.name}}`, `{{store.slogan}}`, `{{store.phone}}`, `{{store.email}}`, `{{store.address}}`
- `{{hero_slides}}` : tableau d’objets pour le carrousel
- `{{menu_items}}` : tableau d’objets pour le menu
- `{{gallery_images}}` : tableau d’URLs pour la galerie
- `{{testimonials}}` : tableau d’avis clients
- `{{opening_hours}}` : objet contenant les horaires
- `{{social_links}}` : tableau de liens sociaux

> **Important** : Pour les tableaux, la variable doit pointer vers un tableau complet. Le moteur de remplacement (`replaceVariables`) transformera la chaîne `"{{variable}}"` en la valeur réelle.

---

## 5. Intégration des fichiers statiques (CSS, images, JS)

### CSS

1. Copiez les fichiers CSS du template dans le dossier `public/templates/[nom-du-template]/css/`.
2. Dans la page de prévisualisation (`app/preview/[templateId]/page.tsx`), chargez ces styles dynamiquement lorsque le template est utilisé. Exemple :

```tsx
useEffect(() => {
  if (template?.name === 'Mon Template') {
    const styles = [
      '/templates/mon-template/css/bootstrap.css',
      '/templates/mon-template/css/app.css',
    ];
    const links = styles.map(href => {
      const link = document.createElement('link');
      link.rel = 'stylesheet';
      link.href = href;
      document.head.appendChild(link);
      return link;
    });
    return () => links.forEach(link => link.remove());
  }
}, [template]);
```

### Images

Placez les images du template dans `public/templates/[nom-du-template]/images/`. Dans le JSON, utilisez des chemins absolus commençant par `/templates/...`.

Exemple : `"/templates/mon-template/images/hero.jpg"`.

### JavaScript

Si le template utilise des scripts personnalisés (par exemple pour des animations), vous pouvez les charger de la même manière avec `<script>` ou les réécrire en React. Pour les librairies comme Swiper, AOS, etc., utilisez les versions npm déjà présentes dans le projet.

---

## 6. Insertion du template en base de données

Connectez-vous à votre base MySQL (via phpMyAdmin ou ligne de commande) et insérez un nouvel enregistrement dans la table `templates`.

### Exemple de requête SQL

```sql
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
  version,
  author,
  tags,
  features
) VALUES (
  UUID(),
  'mon-template',
  'Mon Template',
  'Description du template...',
  (SELECT id FROM categories WHERE slug = 'restaurants'), -- ou l'ID de la catégorie
  'template-key-unique',
  0.00,
  FALSE,
  TRUE,
  TRUE,
  '/templates/mon-template/preview.jpg',
  '{ ... le JSON complet ... }',
  '1.0.0',
  'WIC-STORE',
  '["moderne","restaurant"]',
  '["menu","gallery","contact"]'
);
```

**Remarques :**
- `id` est généré automatiquement par `UUID()`.
- `template_key` doit être unique au sein de la catégorie.
- `json_config` doit contenir le JSON que vous avez préparé (attention à bien échapper les guillemets).
- `preview_image` est le chemin vers une image de présentation du template (à placer dans `public/templates/...`).

---

## 7. Test du template

### Prévisualisation

1. Assurez-vous que le template apparaît dans la galerie (`/templates`).
2. Cliquez sur "Aperçu" pour le template que vous venez d’ajouter.
3. Vérifiez que toutes les sections s’affichent correctement, avec les données de démonstration.
4. Si certaines sections manquent ou plantent, consultez la console du navigateur (F12) pour identifier les erreurs (composant non trouvé, variable manquante, etc.).

### Données de démonstration

Pour la prévisualisation, les données de démonstration sont définies dans `app/preview/[templateId]/page.tsx` (objet `demoData`). Si votre template utilise de nouvelles variables, ajoutez-les à cet objet.

Exemple :

```ts
const demoData = {
  // ... variables existantes
  ma_nouvelle_variable: [
    { champ1: 'valeur1', champ2: 'valeur2' }
  ]
};
```

### Correction des erreurs

- **"Component X non trouvé"** : Vérifiez que le composant est exporté dans `index.ts` et que le nom dans le JSON correspond exactement.
- **"map is not a function"** : La variable attendue est un tableau, mais elle n’a pas été remplacée correctement. Vérifiez que la variable est bien présente dans `demoData` et que le chemin est correct.
- **Erreurs 404 sur les images** : Placez les images au bon endroit ou modifiez les chemins dans le JSON / `demoData`.

---

## 8. Ajout de nouvelles pages (optionnel)

Si votre template contient plusieurs pages (ex: à propos, contact, menu), vous pouvez les définir dans la section `pages` du JSON. Exemple :

```json
{
  "pages": {
    "home": { "sections": [...] },
    "about": { "sections": [...] },
    "contact": { "sections": [...] }
  }
}
```

Pour naviguer entre les pages, vous devrez créer des liens dans le composant `Header` (par exemple). Le routage est géré par Next.js via les sous-domaines. La page affichée dépendra de l’URL (ex: `/about`). Le rendu est assuré par la route dynamique `app/[subdomain]/[slug]/page.tsx` qui utilise la même logique que `PreviewPage`.

---

## 9. Bonnes pratiques

- **Nommage des composants** : Utilisez des noms explicites et cohérents.
- **Réutilisabilité** : Si une section est très similaire à une section existante, envisagez de la mutualiser.
- **Performance** : Évitez de charger des CSS ou JS inutiles ; privilégiez le chargement dynamique.
- **Documentation** : Pour chaque nouveau template, notez les variables spécifiques utilisées afin de faciliter la configuration par les utilisateurs.

---

## 10. Exemple complet : ajout du template "Basilico"

Pour référence, voici les étapes que nous avons suivies pour intégrer le template Basilico :

1. **Téléchargement** du template depuis ThemeForest.
2. **Découpage** en 16 sections (TopBar, Header, HeroSlider, etc.).
3. **Création** des composants React dans `components/templates/sections/`.
4. **Écriture** du JSON décrivant la page d’accueil (avec toutes les sections).
5. **Copie** des fichiers CSS dans `public/templates/basilico/css/`.
6. **Ajout** du chargement dynamique des CSS dans `PreviewPage`.
7. **Insertion** en base avec la requête SQL appropriée.
8. **Test** et ajustement des données de démonstration.

---

## 11. Dépannage courant

| Problème | Solution |
|----------|----------|
| Les styles ne s’appliquent pas | Vérifiez que les fichiers CSS sont bien copiés et que le chemin est correct. Assurez-vous que le chargement dynamique est déclenché. |
| Les images ne chargent pas | Placez les images dans `public/templates/...` ou modifiez les chemins dans le JSON. Vérifiez les droits d’accès. |
| Une section ne s’affiche pas | Vérifiez la console pour une erreur JavaScript. Assurez-vous que le composant est exporté et que ses props sont correctes. |
| La variable n’est pas remplacée | Vérifiez que la variable existe dans `demoData` et que le chemin est correct (ex: `{{store.name}}`). |
| Le template n’apparaît pas dans la galerie | Vérifiez que `is_active` est `TRUE` en base et que la catégorie existe. |

---

## 12. Ressources

- [Documentation Next.js](https://nextjs.org/docs)
- [Guide Tailwind CSS](https://tailwindcss.com/docs)
- [Swiper React](https://swiperjs.com/react)
- [FontAwesome avec React](https://fontawesome.com/docs/web/use-with/react/)

---

Avec ce guide, vous pouvez ajouter n’importe quel template à la plateforme. N’hésitez pas à adapter les étapes en fonction des spécificités de chaque design. Bonne intégration !