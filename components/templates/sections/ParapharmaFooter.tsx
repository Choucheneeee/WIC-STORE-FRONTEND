'use client';

import { motion } from 'framer-motion';
import { Phone, Mail, MapPin, Clock, FlaskRound } from 'lucide-react';

interface ParapharmaFooterProps {
  brandName?: string;
  tagline?: string;
  description?: string;
  socialLinks?: Array<{
    name: string;
    url: string;
  }>;
  contactInfo?: {
    phone?: string;
    email?: string;
    address?: string;
    hours?: string;
  };
  productLinks?: string[];
  serviceLinks?: string[];
}

export function ParapharmaFooter({
  brandName = 'ParaPharma',
  tagline = 'Premium',
  description = 'Votre parapharmacie de confiance pour tous vos besoins santé et bien-être depuis 2014.',
  socialLinks = [
    { name: 'Facebook', url: '#' },
    { name: 'Instagram', url: '#' },
    { name: 'Twitter', url: '#' }
  ],
  contactInfo = {
    phone: '01 23 45 67 89',
    email: 'contact@parapharma.fr',
    address: '123 Rue de Paris, 75001',
    hours: 'Lun-Sam: 9h-19h'
  },
  productLinks = ['Soins Visage', 'Compléments', 'Hygiène', 'Bébé', 'Solaire'],
  serviceLinks = ['Nous Contacter', 'FAQ', 'Livraison', 'Retours', 'Mentions légales']
}: ParapharmaFooterProps) {
  return (
    <footer className="bg-slate-950 text-white py-16">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 bg-gradient-to-br from-slate-700 to-slate-800 rounded-xl flex items-center justify-center">
                <FlaskRound className="w-5 h-5 text-white" />
              </div>
              <div>
                <h3 className="text-lg font-bold">{brandName}</h3>
                <p className="text-xs text-slate-400 tracking-widest uppercase">{tagline}</p>
              </div>
            </div>
            <p className="text-slate-400 leading-relaxed mb-6">
              {description}
            </p>
            <div className="flex gap-4">
              {socialLinks.map((social) => (
                <motion.a
                  key={social.name}
                  href={social.url}
                  whileHover={{ scale: 1.1 }}
                  className="w-10 h-10 bg-slate-800 rounded-full flex items-center justify-center hover:bg-slate-700 transition-colors"
                >
                  <span className="text-xs font-bold">{social.name[0]}</span>
                </motion.a>
              ))}
            </div>
          </div>
          
          <div>
            <h4 className="font-bold text-lg mb-6">Produits</h4>
            <ul className="space-y-3 text-slate-400">
              {productLinks.map((item) => (
                <li key={item}>
                  <a href="#" className="hover:text-white transition-colors">{item}</a>
                </li>
              ))}
            </ul>
          </div>
          
          <div>
            <h4 className="font-bold text-lg mb-6">Service Client</h4>
            <ul className="space-y-3 text-slate-400">
              {serviceLinks.map((item) => (
                <li key={item}>
                  <a href="#" className="hover:text-white transition-colors">{item}</a>
                </li>
              ))}
            </ul>
          </div>
          
          <div>
            <h4 className="font-bold text-lg mb-6">Contact</h4>
            <ul className="space-y-4 text-slate-400">
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-slate-500" />
                <span>{contactInfo.phone}</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-slate-500" />
                <span>{contactInfo.email}</span>
              </li>
              <li className="flex items-center gap-3">
                <MapPin className="w-5 h-5 text-slate-500" />
                <span>{contactInfo.address}</span>
              </li>
              <li className="flex items-center gap-3">
                <Clock className="w-5 h-5 text-slate-500" />
                <span>{contactInfo.hours}</span>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="pt-8 border-t border-slate-800 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-slate-500 text-sm">
            © 2024 {brandName} {tagline}. Tous droits réservés.
          </p>
          <div className="flex gap-6 text-sm text-slate-500">
            <a href="#" className="hover:text-white transition-colors">Confidentialité</a>
            <a href="#" className="hover:text-white transition-colors">CGV</a>
            <a href="#" className="hover:text-white transition-colors">Cookies</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
