'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import * as Sections from '@/components/templates/sections'; // importe tous les composants de section
import { replaceVariables } from '@/lib/template-engine';
import Link from 'next/link';

// Données de démonstration pour le store et autres contenus
const demoData = {
  store: {
    name: 'Chez Hassan',
    slogan: 'Couscous et grillades traditionnels',
    phone: '71 123 456',
    email: 'contact@chezhassan.tn',
    address: '15 Rue de la Liberté, Tunis',
    hero_image: '/demo/slider/img_slider_1.jpg',
    logo_url: '/demo/logo/logo.png',
  },
  hero_slides: [
    {
      image: '/demo/slider/img_slider_1.jpg',
      title: 'It’s time to enjoy <br /> the finer things in life.',
      subtitle: 'Craving some delicious Paris food? ...',
      ctaText: 'discovery menu',
      ctaLink: '/menu',
      phone: '978-212-8600',
    },
    {
      image: '/demo/slider/img_slider_12.jpg',
      title: 'The pleasure of <br> variety on your plate',
      subtitle: 'Craving some delicious Paris food? ...',
      ctaText: 'discovery menu',
      ctaLink: '/menu',
      phone: '978-212-8600',
    },
  ],
  why_choose_tabs: [
    {
      title: 'your private event',
      description:
        'The restaurant has a luxurious and elegant space, ensuring that utensils, tables and chairs and other items are always clean. Customers will feel secure and comfortable at home when dining at our restaurant. Donec ullamcorper justo ac dolor sagittis mattis.',
      features: [
        'music and space',
        'atmosphere of fun',
        'Experience the cozy space',
        'everything is always clean and tidy',
      ],
    },
    {
      title: 'food safety',
      description:
        'The restaurant has a luxurious and elegant space, ensuring that utensils, tables and chairs and other items are always clean. Customers will feel secure and comfortable at home when dining at our restaurant. Donec ullamcorper justo ac dolor sagittis mattis.',
      features: [
        'music and space',
        'atmosphere of fun',
        'Experience the cozy space',
        'everything is always clean and tidy',
      ],
    },
    {
      title: 'luxury space',
      description:
        'The restaurant has a luxurious and elegant space, ensuring that utensils, tables and chairs and other items are always clean. Customers will feel secure and comfortable at home when dining at our restaurant. Donec ullamcorper justo ac dolor sagittis mattis.',
      features: [
        'music and space',
        'atmosphere of fun',
        'Experience the cozy space',
        'everything is always clean and tidy',
      ],
    },
  ],
  why_choose_images: ['/demo/section/choose.jpg', '/demo/section/choose-1.jpg'],
  testimonials: [
    {
      quoteIcon: '/demo/icon/quote.png',
      text: 'Good restaurant, delicious food, classy atmosphere',
      rating: 5,
      author: 'Margaret',
      role: 'Food critic',
    },
    {
      quoteIcon: '/demo/icon/quote.png',
      text: 'Good restaurant, delicious food, classy atmosphere',
      rating: 5,
      author: 'Margaret',
      role: 'Food critic',
    },
    {
      quoteIcon: '/demo/icon/quote.png',
      text: 'Good restaurant, delicious food, classy atmosphere',
      rating: 5,
      author: 'Margaret',
      role: 'Food critic',
    },
  ],
  vouchers: {
    left_image: '/demo/section/menu2.jpg',
    right_image: '/demo/section/menu3.jpg',
    online: {
      icon: '/demo/icon/shopping-bag.png',
      title: 'order online',
      description:
        'Why to wait in line, When you can order online. Suspendisse mattis tincidunt ornare. Suspendisse potent',
      buttonText: 'order now',
      buttonLink: '#',
    },
    gift: {
      icon: '/demo/icon/gift-card.png',
      title: 'Gift vouchers',
      description:
        'Offer an unforgettable experience at our restaurant to your dear ones. Suspendisse mattis tincidunt ornare.',
      buttonText: 'buy now',
      buttonLink: '#',
    },
  },
  blog_posts: [
    {
      image: '/demo/section/blog-01.jpg',
      day: '25',
      month: 'Jun 23',
      title: 'How to Design a Small Restaurant',
      author: 'Jhon Matter',
      category: 'Restaurant, Food',
      excerpt:
        'Bigger certainly doesn’t mean better when giving your guests a memorable dining experience and a tasty meal...',
      link: '/blog-single',
    },
    {
      image: '/demo/section/blog-02.jpg',
      day: '25',
      month: 'Jun 23',
      title: 'How Real Restaurants Approach Benefits',
      author: 'Jhon Matter',
      category: 'Restaurant, Food',
      excerpt:
        'Bigger certainly doesn’t mean better when giving your guests a memorable dining experience and a tasty meal...',
      link: '/blog-single',
    },
    {
      image: '/demo/section/blog-03.jpg',
      day: '25',
      month: 'Jun 23',
      title: 'The Impact of The New Steps of Service',
      author: 'Jhon Matter',
      category: 'Restaurant, Food',
      excerpt:
        'Bigger certainly doesn’t mean better when giving your guests a memorable dining experience and a tasty meal...',
      link: '/blog-single',
    },
  ],
  chef: {
    images: ['/demo/section/chef1.jpg', '/demo/section/chef2.jpg'],
    description:
      'We see our customers as invited guests to a party, and we are the hosts. It’s our job every day to make every important aspect of the customer experience a little bit better. Simple and balanced. Alexander Petillo brings together flavors and specialties.',
  },
  about: {
    image: '/demo/section/about.jpg',
    title: 'Enjoy An Exceptional Journey of Taste',
    paragraphs: [
      'Our buzzy food-hall style concept...',
      'Enjoy a verdant Garden to Glass experience...',
    ],
  },
  location: {
    left_image: '/demo/section/map1.jpg',
    right_image: '/demo/section/map2.jpg',
  },
  footer: {
    logo: '/demo/logo/logofooter.png',
    description:
      'Our buzzy food-hall style concept is inspired by international dining styles, especially in Asia. Explore the following fast-action food',
    social_links: [
      { icon: 'fa-brands fa-facebook-f', url: '#' },
      { icon: 'fa-brands fa-twitter', url: '#' },
      { icon: 'fa-solid fa-envelope', url: '#' },
      { icon: 'fa-brands fa-instagram', url: '#' },
    ],
    opening_hours: [
      'Mon - Fri : 9:00am - 22:00pm',
      'Sat: 10:00am - 23:00pm',
      'Sun: 5:00pm - 23:00pm',
      'Holidays: Closed',
      'Happy Hours: 18:00pm - 20:00pm',
    ],
    location: {
      address: '4517 Washington Ave. Manchester, Kentucky 39495, USA',
      email: 'Basilicofood123@gmail.com',
      phone: '978-212-8600',
    },
  },
  gallery_items: [
    {
      image: '/demo/section/gallery-1.jpg',
      name: 'Tender Octopus and Fennel',
      category: 'Food - Restaurant',
      description:
        'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Pellentesque fringilla semper nulla in pulvinar.',
      link: '#',
    },
    {
      image: '/demo/section/gallery-2.jpg',
      name: 'Tender Octopus and Fennel',
      category: 'Food - Restaurant',
      description:
        'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Pellentesque fringilla semper nulla in pulvinar.',
      link: '#',
    },
    {
      image: '/demo/section/gallery-3.jpg',
      name: 'Tender Octopus and Fennel',
      category: 'Food - Restaurant',
      description:
        'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Pellentesque fringilla semper nulla in pulvinar.',
      link: '#',
    },
    {
      image: '/demo/section/gallery-4.jpg',
      name: 'Tender Octopus and Fennel',
      category: 'Food - Restaurant',
      description:
        'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Pellentesque fringilla semper nulla in pulvinar.',
      link: '#',
    },
  ],
  opening_hours: {
    weekdays: '7:00 am - 22:00 pm',
    saturday: '8:00 am - 23:00 pm',
    sunday: '6:30 pm - 23:00 pm',
    holidays: 'Closed',
    breakfast: {
      weekdays: '7:00 am - 11:30 am',
      saturday: '8:00 am - 11:30 am',
      sunday: '6:30 am - 11:30 am',
      holidays: 'Closed',
    },
    lunchDinner: {
      weekdays: '11:30 am - 22:00 pm',
      saturday: '10:30 am - 23:00 pm',
      sunday: '10:00 am - 23:00 am',
      holidays: 'Closed',
    },
  },
  opening_image: '/demo/section/opening.jpg',
  menu_categories: [
    {
      name: 'sperical menu',
      leftImage: '/demo/section/menu.jpg',
      rightImage: '/demo/section/menu1.jpg',
      items: [
        {
          name: 'Tender Octopus and Fennel',
          description: 'Citrus, wild rocket condiment.',
          price: '$25',
        },
        {
          name: 'Purple Corn Tostada',
          description: 'Ricotta, goat cheese, beetroot and datterini.',
          price: '$36',
        },
        {
          name: "Bruno's Scribble",
          description: 'Culatello, Spalla Cotta, Mortadella, Culacciona.',
          price: '$59',
        },
        {
          name: 'Wild Mushroom Arancini',
          description: 'Porcini purée, parmesan, basil.',
          price: '$18',
        },
        {
          name: 'Crispy Skin Chicken',
          description: 'Ricotta, radicchio, prosciutto salad, cabernet.',
          price: '$25',
        },
        {
          name: 'Tender Octopus and Fennel',
          description: 'Citrus, wild rocket condiment.',
          price: '$25',
        },
      ],
    },
    // Ajoutez les autres catégories (drinks, seafood, desserts) si nécessaire
  ],
};

export default function PreviewPage() {
  const { templateId } = useParams();
  const [template, setTemplate] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
  if (!templateId) return;
  console.log('Fetching template:', templateId);
  fetch(`/api/templates/${templateId}`)
    .then((res) => {
      console.log('Response status:', res.status);
      if (!res.ok) throw new Error('Template introuvable');
      return res.json();
    })
    .then((data) => {
      console.log('Template data received:', data);
      setTemplate(data);
      setLoading(false);
    })
    .catch((err) => {
      console.error('Error fetching template:', err);
      setError(err.message);
      setLoading(false);
    });
}, [templateId]);


// Dans app/preview/[templateId]/page.tsx
useEffect(() => {
  if (!template) return;

  // Détection du template Basilico (tu peux utiliser template.name, template.display_name ou un ID spécifique)
  if (template.name === 'Basilico Restaurant' || template.id === '092c1d27-1811-11f1-a719-d63cbedef3b6') {
    const styles = [
      '/templates/basilico/css/bootstrap.css',
      '/templates/basilico/css/swiper-bundle.min.css',
      '/templates/basilico/css/app.css',
    ];

    const links = styles.map(href => {
      const link = document.createElement('link');
      link.rel = 'stylesheet';
      link.href = href;
      document.head.appendChild(link);
      return link;
    });

    // Nettoyage : retirer les styles quand le composant est démonté ou que le template change
    return () => {
      links.forEach(link => link.remove());
    };
  }
}, [template]);

  if (loading) return <div>Chargement de la prévisualisation...</div>;
  if (error) return <div>Erreur : {error}</div>;

  // 1. Récupérer la configuration du template (json_config)
  const templateConfig = template.json_config;

  // 2. Remplacer les variables {{...}} par les données de démo
  const processedConfig = replaceVariables(templateConfig, demoData);
  console.log('processedConfig', JSON.stringify(processedConfig, null, 2));

  // 3. Récupérer la page d'accueil (ou la première page) du template
  const homePage = processedConfig.pages?.home || processedConfig.pages[Object.keys(processedConfig.pages)[0]];

  if (!homePage) return <div>Aucune page trouvée dans ce template.</div>;

  return (
    <div style={{ padding: '20px', backgroundColor: '#f5f5f5' }}>
      <h1 style={{ marginBottom: '20px' }}>Prévisualisation : {template.display_name}</h1>
      
      <Link href={"/templates"} style={{ color: 'blue', textDecoration: 'underline' }}>
        Retour aux templates
        </Link>
      <div style={{ border: '1px solid #ccc', borderRadius: '8px', overflow: 'hidden', backgroundColor: 'white' }}>
        {/* Rendu des sections de la page */}
        {homePage.sections.map((section: any, index: number) => {
          const Component = Sections[section.type as keyof typeof Sections];
          if (!Component) {
            return <div key={index} style={{ color: 'red' }}>Composant "{section.type}" non trouvé</div>;
          }
          return <Component key={index} {...section.props} />;
        })}
      </div>
    </div>
  );
}