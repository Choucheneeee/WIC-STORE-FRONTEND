'use client';

import { motion } from 'framer-motion';
import { Star, Heart, ArrowRight, Package } from 'lucide-react';

interface ProductsSectionProps {
  title?: string;
  subtitle?: string;
  viewAllText?: string;
  products?: Array<{
    id: number;
    name: string;
    brand: string;
    price: number;
    originalPrice: number;
    rating: number;
    reviews: number;
    badge?: string;
    description: string;
  }>;
}

export function ProductsSection({
  title = 'Nos Coups de Cœur',
  subtitle = 'Une sélection rigoureuse de nos produits les plus appréciés par nos clients',
  viewAllText = 'Voir tous les produits',
  products = [
    { 
      id: 1, 
      name: 'Crème Régénérante Nuit', 
      brand: 'DermaScience',
      price: 89.90, 
      originalPrice: 129.90,
      rating: 4.9, 
      reviews: 456,
      badge: 'Best-Seller',
      description: 'Formule exclusive avec acide hyaluronique et rétinol pour une peau visiblement plus jeune.'
    },
    { 
      id: 2, 
      name: 'Complexe Vitamine B12', 
      brand: 'NutriVital',
      price: 34.90, 
      originalPrice: 49.90,
      rating: 4.8, 
      reviews: 892,
      badge: 'Nouveau',
      description: 'Boostez votre énergie et votre système immunitaire avec notre formule haute absorption.'
    },
    { 
      id: 3, 
      name: 'Huile Sensorielle Bébé', 
      brand: 'MamanSoin',
      price: 28.90, 
      originalPrice: 38.90,
      rating: 4.9, 
      reviews: 234,
      badge: 'Bio',
      description: '100% naturelle, cette huile nourrissante protège la peau délicate de bébé.'
    },
    { 
      id: 4, 
      name: 'Déodorant Minéral', 
      brand: 'PureNature',
      price: 18.90, 
      originalPrice: 24.90,
      rating: 4.7, 
      reviews: 567,
      badge: 'Éco',
      description: 'Protection efficace sans aluminium, respectueuse de votre peau et de votre environnement.'
    }
  ]
}: ProductsSectionProps) {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.15 } }
  };

  const itemVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { duration: 0.6, ease: "easeOut" as const } }
  };

  return (
    <section className="py-20 lg:py-32 bg-slate-50">
      <div className="container mx-auto px-6">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-col md:flex-row md:items-end justify-between mb-16"
        >
          <div>
            <h2 className="text-4xl lg:text-5xl font-bold text-slate-900 mb-4">
              {title}
            </h2>
            <p className="text-lg text-slate-600 max-w-xl">
              {subtitle}
            </p>
          </div>
          <motion.button
            whileHover={{ scale: 1.02 }}
            className="mt-6 md:mt-0 flex items-center gap-2 text-slate-900 font-semibold"
          >
            <span>{viewAllText}</span>
            <ArrowRight className="w-5 h-5" />
          </motion.button>
        </motion.div>

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
        >
          {products.map((product) => (
            <motion.div
              key={product.id}
              variants={itemVariants}
              whileHover={{ y: -8 }}
              className="group bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all border border-gray-100"
            >
              <div className="relative aspect-square bg-gradient-to-br from-slate-100 to-slate-200 p-6 flex items-center justify-center">
                <Package className="w-24 h-24 text-slate-400 group-hover:scale-110 transition-transform" />
                
                {product.badge && (
                  <div className="absolute top-4 left-4">
                    <span className="px-3 py-1 bg-slate-900 text-white text-xs font-semibold rounded-full">
                      {product.badge}
                    </span>
                  </div>
                )}
                
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  className="absolute top-4 right-4 w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-md opacity-0 group-hover:opacity-100 transition-opacity"
                >
                  <Heart className="w-5 h-5 text-slate-600" />
                </motion.button>
              </div>

              <div className="p-6">
                <p className="text-sm text-slate-500 mb-1">{product.brand}</p>
                <h3 className="text-lg font-bold text-slate-900 mb-2 group-hover:text-blue-600 transition-colors">
                  {product.name}
                </h3>
                <p className="text-sm text-slate-600 mb-4 line-clamp-2">{product.description}</p>
                
                <div className="flex items-center gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star 
                      key={i} 
                      className={`w-4 h-4 ${i < Math.floor(product.rating) ? 'text-amber-400 fill-current' : 'text-gray-300'}`} 
                    />
                  ))}
                  <span className="text-sm text-slate-500 ml-2">({product.reviews})</span>
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <span className="text-2xl font-bold text-slate-900">{product.price}€</span>
                    <span className="text-sm text-slate-400 line-through ml-2">{product.originalPrice}€</span>
                  </div>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="bg-slate-900 text-white px-4 py-2 rounded-full text-sm font-medium hover:bg-slate-800 transition-colors"
                  >
                    Ajouter
                  </motion.button>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
