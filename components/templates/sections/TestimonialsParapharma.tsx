'use client';

import { motion } from 'framer-motion';
import { Star } from 'lucide-react';

interface TestimonialsParapharmaProps {
  title?: string;
  subtitle?: string;
  testimonials?: Array<{
    name: string;
    role: string;
    text: string;
    rating: number;
  }>;
}

export function TestimonialsParapharma({
  title = 'Ils nous font confiance',
  subtitle = 'Découvrez ce que nos clients disent de nous',
  testimonials = [
    { name: 'Sophie Martin', role: 'Cliente fidèle', text: "Des produits d'exception et un service irréprochable. Je ne fais confiance qu'à eux pour ma santé.", rating: 5 },
    { name: 'Dr. Thomas Bernard', role: 'Médecin généraliste', text: 'Je recommande souvent cette parapharmacie à mes patients. La qualité est toujours au rendez-vous.', rating: 5 },
    { name: 'Marie Dubois', role: 'Maman de 3 enfants', text: "Enfin une parapharmacie où je trouve tout ce dont ma famille a besoin, avec des conseils avisés.", rating: 5 }
  ]
}: TestimonialsParapharmaProps) {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.15 } }
  };

  const itemVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { duration: 0.6, ease: "easeOut" as const } }
  };

  return (
    <section className="py-20 lg:py-32 bg-gradient-to-br from-slate-900 to-slate-800 text-white">
      <div className="container mx-auto px-6">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl lg:text-5xl font-bold mb-4">
            {title}
          </h2>
          <p className="text-lg text-slate-300 max-w-2xl mx-auto">
            {subtitle}
          </p>
        </motion.div>

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
        >
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              whileHover={{ y: -5 }}
              className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/10"
            >
              <div className="flex gap-1 mb-6">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 text-amber-400 fill-current" />
                ))}
              </div>
              <p className="text-lg text-white/90 mb-6 leading-relaxed">"{testimonial.text}"</p>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-500 rounded-full flex items-center justify-center font-bold">
                  {testimonial.name.split(' ').map(n => n[0]).join('')}
                </div>
                <div>
                  <p className="font-semibold">{testimonial.name}</p>
                  <p className="text-sm text-slate-400">{testimonial.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
