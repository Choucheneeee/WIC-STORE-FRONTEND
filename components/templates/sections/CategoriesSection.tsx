'use client';

import { motion } from 'framer-motion';
import { Sparkles, Leaf, Droplet, Sun, ChevronRight } from 'lucide-react';

interface CategoriesSectionProps {
  title?: string;
  subtitle?: string;
  categories?: Array<{
    name: string;
    count: string;
    icon: string;
    color: string;
  }>;
}

const iconMap: Record<string, React.ElementType> = {
  Sparkles,
  Leaf,
  Droplet,
  Sun,
};

const colorMap: Record<string, string> = {
  'rose-pink': 'from-rose-400 to-pink-600',
  'emerald-green': 'from-emerald-400 to-green-600',
  'cyan-blue': 'from-cyan-400 to-blue-600',
  'amber-orange': 'from-amber-400 to-orange-500',
};

export function CategoriesSection({
  title = 'Nos Catégories',
  subtitle = 'Explorez notre gamme complète de produits pour chaque besoin',
  categories = [
    { name: 'Soins Visage', count: '124 produits', icon: 'Sparkles', color: 'rose-pink' },
    { name: 'Compléments', count: '89 produits', icon: 'Leaf', color: 'emerald-green' },
    { name: 'Hygiène', count: '67 produits', icon: 'Droplet', color: 'cyan-blue' },
    { name: 'Solaire', count: '34 produits', icon: 'Sun', color: 'amber-orange' }
  ]
}: CategoriesSectionProps) {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.15 } }
  };

  const itemVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { duration: 0.6, ease: "easeOut" as const } }
  };

  return (
    <section className="py-20 lg:py-32">
      <div className="container mx-auto px-6">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl lg:text-5xl font-bold text-slate-900 mb-4">
            {title}
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            {subtitle}
          </p>
        </motion.div>

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {categories.map((category, index) => {
            const IconComponent = iconMap[category.icon] || Sparkles;
            const colorClass = colorMap[category.color] || 'from-gray-400 to-gray-600';
            
            return (
              <motion.div
                key={index}
                variants={itemVariants}
                whileHover={{ y: -8, scale: 1.02 }}
                className="group relative bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all cursor-pointer border border-gray-100"
              >
                <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${colorClass} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                  <IconComponent className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-2">{category.name}</h3>
                <p className="text-slate-500">{category.count}</p>
                <div className="mt-4 flex items-center text-sm font-medium text-slate-700 group-hover:text-slate-900">
                  <span>Voir tout</span>
                  <ChevronRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
