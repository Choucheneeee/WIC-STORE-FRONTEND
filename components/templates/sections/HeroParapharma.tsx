'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, ArrowRight, Package, Check } from 'lucide-react';
import { useState } from 'react';

interface HeroParapharmaProps {
  badge?: string;
  title?: string;
  subtitle?: string;
  description?: string;
  products?: Array<{
    name: string;
    subtitle: string;
    price: string;
    image: string;
  }>;
  primaryButtonText?: string;
  secondaryButtonText?: string;
  stats?: Array<{
    value: string;
    label: string;
  }>;
}

export function HeroParapharma({
  badge = 'Nouvelle Collection 2024',
  title = 'Votre bien-être,',
  subtitle = 'notre priorité',
  description = 'Découvrez notre sélection exclusive de produits parapharmaceutiques haut de gamme, soigneusement choisis pour votre santé et votre beauté.',
  products = [
    { name: 'Sérum Anti-âge Élixir', subtitle: 'Régénération cellulaire', price: '89,90€', image: 'bg-gradient-to-br from-rose-100 to-pink-200' },
    { name: 'Vitamine D3 Pure', subtitle: 'Bien-être quotidien', price: '24,90€', image: 'bg-gradient-to-br from-blue-100 to-cyan-200' },
    { name: 'Crème Hydratante Luxe', subtitle: 'Hydratation 24H', price: '45,90€', image: 'bg-gradient-to-br from-amber-100 to-orange-200' }
  ],
  primaryButtonText = 'Découvrir nos produits',
  secondaryButtonText = 'Nos services',
  stats = [
    { value: '15K+', label: 'Clients' },
    { value: '500+', label: 'Produits' },
    { value: '4.9', label: 'Note moyenne' }
  ]
}: HeroParapharmaProps) {
  const [activeProduct, setActiveProduct] = useState(0);

  return (
    <section className="relative pt-32 pb-20 lg:pt-40 lg:pb-32 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-slate-50 via-white to-blue-50" />
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="inline-flex items-center gap-2 bg-white px-4 py-2 rounded-full shadow-sm border border-gray-100 mb-6"
            >
              <Sparkles className="w-4 h-4 text-amber-500" />
              <span className="text-sm font-medium text-slate-700">{badge}</span>
            </motion.div>
            
            <h1 className="text-5xl lg:text-7xl font-bold text-slate-900 leading-tight mb-6">
              {title}
              <span className="block bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                {subtitle}
              </span>
            </h1>
            
            <p className="text-lg text-slate-600 mb-8 max-w-lg leading-relaxed">
              {description}
            </p>

            <div className="flex flex-wrap gap-4">
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="bg-slate-900 text-white px-8 py-4 rounded-full font-semibold flex items-center gap-3 hover:bg-slate-800 transition-colors"
              >
                <span>{primaryButtonText}</span>
                <ArrowRight className="w-5 h-5" />
              </motion.button>
              
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="border-2 border-slate-200 text-slate-700 px-8 py-4 rounded-full font-semibold hover:border-slate-400 transition-colors"
              >
                {secondaryButtonText}
              </motion.button>
            </div>

            <div className="flex gap-8 mt-12 pt-8 border-t border-gray-200">
              {stats.map((stat, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 + index * 0.1 }}
                >
                  <div className="text-3xl font-bold text-slate-900">{stat.value}</div>
                  <div className="text-sm text-slate-500">{stat.label}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeProduct}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.5 }}
                  className={`aspect-square rounded-3xl ${products[activeProduct].image} flex items-center justify-center shadow-2xl`}
                >
                  <div className="text-center">
                    <Package className="w-32 h-32 text-slate-700/30 mx-auto mb-4" />
                    <p className="text-2xl font-bold text-slate-800">{products[activeProduct].name}</p>
                    <p className="text-slate-600">{products[activeProduct].subtitle}</p>
                    <p className="text-3xl font-bold text-slate-900 mt-4">{products[activeProduct].price}</p>
                  </div>
                </motion.div>
              </AnimatePresence>

              <div className="absolute -bottom-6 left-1/2 transform -translate-x-1/2 flex gap-3">
                {products.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setActiveProduct(index)}
                    className={`w-3 h-3 rounded-full transition-all ${
                      activeProduct === index ? 'bg-slate-900 w-8' : 'bg-slate-300'
                    }`}
                  />
                ))}
              </div>
            </div>

            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 3, repeat: Infinity }}
              className="absolute -top-4 -right-4 bg-white p-4 rounded-2xl shadow-xl border border-gray-100"
            >
              <div className="flex items-center gap-2">
                <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                  <Check className="w-5 h-5 text-green-600" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-slate-900">En stock</p>
                  <p className="text-xs text-slate-500">Livraison rapide</p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
