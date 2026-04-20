'use client';

import { motion } from 'framer-motion';
import { Check } from 'lucide-react';

interface CTASectionProps {
  title?: string;
  subtitle?: string;
  buttonText?: string;
  placeholder?: string;
  trustIndicators?: string[];
}

export function CTASection({
  title = 'Rejoignez notre communauté',
  subtitle = 'Inscrivez-vous pour recevoir nos offres exclusives et nos conseils santé',
  buttonText = "S'inscrire",
  placeholder = 'Votre email',
  trustIndicators = ['Paiement sécurisé', 'Livraison gratuite', 'Service client 24/7']
}: CTASectionProps) {
  return (
    <section className="py-20 lg:py-32 bg-gradient-to-r from-blue-600 to-purple-600 relative overflow-hidden">
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmZmZmYiIGZpbGwtb3BhY2l0eT0iMC4xIj48cGF0aCBkPSJNMzYgMzRoLTJ2LTRoMnY0em0wLTZ2LTRoLTJ2NGgyem0tNiA2di00aC0ydjRoMnoiLz48L2c+PC9nPjwvc3ZnPg==')] opacity-20" />
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-3xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl lg:text-5xl font-bold text-white mb-6">
              {title}
            </h2>
            <p className="text-xl text-white/90 mb-8">
              {subtitle}
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 max-w-lg mx-auto">
              <input 
                type="email" 
                placeholder={placeholder}
                className="flex-1 px-6 py-4 rounded-full text-slate-900 outline-none focus:ring-4 focus:ring-white/30"
              />
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="bg-slate-900 text-white px-8 py-4 rounded-full font-semibold whitespace-nowrap"
              >
                {buttonText}
              </motion.button>
            </div>
            
            <div className="flex flex-wrap justify-center gap-8 mt-12 text-white/80">
              {trustIndicators.map((item, index) => (
                <div key={index} className="flex items-center gap-2">
                  <Check className="w-5 h-5" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
