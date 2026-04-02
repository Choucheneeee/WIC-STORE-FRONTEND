'use client';

import { motion } from 'framer-motion';
import { Shield, Truck, Users, Award } from 'lucide-react';

interface TrustBarProps {
  benefits?: Array<{
    icon: string;
    title: string;
    description: string;
  }>;
}

const iconMap: Record<string, React.ElementType> = {
  Shield,
  Truck,
  Users,
  Award,
};

export function TrustBar({
  benefits = [
    { icon: 'Shield', title: 'Authentique', description: 'Produits certifiés' },
    { icon: 'Truck', title: 'Express', description: 'Livraison 24H' },
    { icon: 'Users', title: 'Conseils', description: 'Experts diplômés' },
    { icon: 'Award', title: 'Qualité', description: 'Sélection premium' }
  ]
}: TrustBarProps) {
  return (
    <section className="py-8 bg-slate-50 border-y border-gray-100">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {benefits.map((benefit, index) => {
            const IconComponent = iconMap[benefit.icon] || Shield;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="flex items-center gap-4"
              >
                <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center shadow-sm">
                  <IconComponent className="w-6 h-6 text-slate-700" />
                </div>
                <div>
                  <p className="font-semibold text-slate-900">{benefit.title}</p>
                  <p className="text-sm text-slate-500">{benefit.description}</p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
