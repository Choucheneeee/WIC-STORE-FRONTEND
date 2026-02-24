// app/page.tsx
import Link from 'next/link';
import Image from 'next/image';

export default function Accueil() {
  return (
    <div className="bg-[#F8FAFC] min-h-screen font-sans text-[#334155]">
      {/* Navigation plus compacte */}
      <nav className="bg-white shadow-sm sticky top-0 z-10">
        <div className="container mx-auto px-4 py-2 flex items-center justify-between flex-wrap">
          {/* Logo plus petit */}
          <Link href="/" className="flex items-center">
            <Image
              src="/logo.webp"
              alt="WIC-STORE Logo"
              width={120}
              height={20}
              className="h-auto w-auto"
              priority
            />
          </Link>

          {/* Liens de navigation avec animation au survol */}
          <div className="hidden md:flex space-x-6 text-[#334155] font-medium">
            {['Fonctionnalités', 'Comment ça marche', 'Templates', 'Tarifs', 'FAQ', 'Contact'].map((item, idx) => {
              const href = `#${item.toLowerCase().replace(/ /g, '-').replace(/[éè]/g, 'e')}`;
              return (
                <a
                  key={idx}
                  href={href}
                  className="relative after:absolute after:bottom-0 after:left-0 after:h-0.5 after:w-0 after:bg-[#1A4D8C] after:transition-all after:duration-300 hover:after:w-full"
                >
                  {item}
                </a>
              );
            })}
          </div>

          <div className="flex gap-3">
            <Link
              href="/login"
              className="px-4 py-2 border border-[#1A4D8C] text-[#1A4D8C] rounded-lg hover:bg-[#1A4D8C] hover:text-white transition"
            >
              Se connecter
            </Link>
            <Link
              href="/register"
              className="px-4 py-2 bg-[#1A4D8C] text-white rounded-lg hover:bg-blue-800 transition"
            >
              S'inscrire
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section (identique) */}
      <section className="container mx-auto px-4 py-20 text-center md:text-left md:flex items-center gap-12">
        <div className="md:w-1/2">
          <h1 className="text-4xl md:text-5xl font-bold text-[#1A4D8C] leading-tight">
            Votre site web professionnel en moins de 10 minutes
          </h1>
          <p className="text-lg text-[#334155] mt-6">
            Créez facilement un site vitrine pour votre restaurant, café ou boutique.
            Aucune compétence technique requise, à partir de 25 DT/mois.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
            <button
              className="px-8 py-4 bg-[#FF6B6B] text-white font-semibold rounded-lg shadow-lg hover:bg-red-400 transition transform hover:scale-105"
            >
              Créer mon site gratuitement
            </button>
            <button
              className="px-8 py-4 border-2 border-[#1A4D8C] text-[#1A4D8C] font-semibold rounded-lg hover:bg-[#1A4D8C] hover:text-white transition"
            >
              Voir comment ça marche
            </button>
          </div>
          <p className="text-sm text-[#334155] mt-4 opacity-75">
            Sans engagement, sans carte bancaire
          </p>
        </div>
        <div className="md:w-1/2 mt-10 md:mt-0">
          <div className="bg-white p-2 rounded-2xl shadow-xl">
            <div className="bg-[#1A4D8C] h-64 rounded-xl flex items-center justify-center text-white text-opacity-50">
              🖼️ Aperçu du tableau de bord
            </div>
          </div>
        </div>
      </section>

      {/* Features avec animation au survol */}
      <section id="features" className="bg-white py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center text-[#1A4D8C] mb-12">
            Pourquoi choisir WIC-STORE ?
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: '⚡',
                title: 'Rapide & Simple',
                desc: 'Créez votre site en moins de 10 minutes sans compétence technique.'
              },
              {
                icon: '💰',
                title: 'Économique',
                desc: "À partir de 25 DT/mois, sans frais cachés, hébergement inclus."
              },
              {
                icon: '🎨',
                title: 'Templates sectoriels',
                desc: 'Des designs adaptés à votre métier : restaurant, café, boutique, services…'
              }
            ].map((feat, idx) => (
              <div
                key={idx}
                className="bg-[#F8FAFC] p-6 rounded-xl shadow hover:shadow-xl transition transform hover:scale-105"
              >
                <div className="text-4xl mb-4">{feat.icon}</div>
                <h3 className="text-xl font-semibold text-[#1A4D8C] mb-2">{feat.title}</h3>
                <p className="text-[#334155]">{feat.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section id="how-it-works" className="py-16 container mx-auto px-4">
        <h2 className="text-3xl font-bold text-center text-[#1A4D8C] mb-12">
          Comment ça marche ?
        </h2>
        <div className="flex flex-col md:flex-row justify-center items-center gap-8">
          {[
            { step: '1', title: 'Inscription', desc: 'Créez votre compte en quelques clics.' },
            { step: '2', title: 'Choix du secteur', desc: 'Sélectionnez votre type de commerce.' },
            { step: '3', title: 'Personnalisation', desc: 'Ajoutez logo, photos et informations.' },
            { step: '4', title: 'Site en ligne', desc: 'Votre site est publié instantanément.' }
          ].map((item, idx) => (
            <div key={idx} className="text-center w-full md:w-1/4 group">
              <div className="w-16 h-16 mx-auto bg-[#1A4D8C] text-white rounded-full flex items-center justify-center text-2xl font-bold group-hover:scale-110 transition">
                {item.step}
              </div>
              <h3 className="text-xl font-semibold mt-4 text-[#1A4D8C]">{item.title}</h3>
              <p className="text-[#334155] mt-2">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Templates preview avec animation */}
      <section id="templates" className="bg-white py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center text-[#1A4D8C] mb-12">
            Des templates adaptés à votre activité
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            {['Restaurant', 'Café', 'Boutique', 'Salon de beauté', 'Service pro', 'Association'].map((type, idx) => (
              <div
                key={idx}
                className="bg-[#F8FAFC] rounded-xl overflow-hidden shadow hover:shadow-xl transition transform hover:scale-105"
              >
                <div className="h-40 bg-[#1A4D8C] flex items-center justify-center text-white text-opacity-50">
                  🖼️ {type}
                </div>
                <div className="p-4">
                  <h3 className="text-xl font-semibold text-[#1A4D8C]">{type}</h3>
                  <p className="text-[#334155] text-sm mt-1">
                    Design moderne avec sections spécialisées.
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="py-16 container mx-auto px-4">
        <h2 className="text-3xl font-bold text-center text-[#1A4D8C] mb-12">
          Des offres adaptées à tous les budgets
        </h2>
        <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          <div className="bg-white p-6 rounded-xl shadow text-center hover:shadow-xl transition transform hover:scale-105">
            <h3 className="text-xl font-bold text-[#1A4D8C]">Basique</h3>
            <p className="text-3xl font-bold mt-2">25 DT<span className="text-sm">/mois</span></p>
            <ul className="mt-4 space-y-2 text-[#334155] text-left">
              <li>✓ Site vitrine responsive</li>
              <li>✓ Template simple</li>
              <li>✓ Support par email</li>
            </ul>
            <button className="mt-6 bg-[#FF6B6B] text-white px-6 py-2 rounded-lg hover:bg-red-400 transition w-full">
              Choisir
            </button>
          </div>
          <div className="bg-[#1A4D8C] text-white p-6 rounded-xl shadow text-center transform scale-105 hover:scale-110 transition">
            <h3 className="text-xl font-bold">Standard</h3>
            <p className="text-3xl font-bold mt-2">45 DT<span className="text-sm">/mois</span></p>
            <ul className="mt-4 space-y-2 text-left">
              <li>✓ Tout du Basique</li>
              <li>✓ Templates avancés</li>
              <li>✓ Statistiques de visite</li>
              <li>✓ Support prioritaire</li>
            </ul>
            <button className="mt-6 bg-[#FF6B6B] text-white px-6 py-2 rounded-lg hover:bg-red-400 transition w-full">
              Choisir
            </button>
          </div>
          <div className="bg-white p-6 rounded-xl shadow text-center hover:shadow-xl transition transform hover:scale-105">
            <h3 className="text-xl font-bold text-[#1A4D8C]">Premium</h3>
            <p className="text-3xl font-bold mt-2">75 DT<span className="text-sm">/mois</span></p>
            <ul className="mt-4 space-y-2 text-[#334155] text-left">
              <li>✓ Tout du Standard</li>
              <li>✓ Nom de domaine personnalisé</li>
              <li>✓ SEO avancé</li>
              <li>✓ Assistance téléphonique</li>
            </ul>
            <button className="mt-6 bg-[#FF6B6B] text-white px-6 py-2 rounded-lg hover:bg-red-400 transition w-full">
              Choisir
            </button>
          </div>
        </div>
      </section>

      {/* Testimonial */}
      <section className="bg-white py-16">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-[#1A4D8C] mb-12">Ils nous font confiance</h2>
          <div className="max-w-2xl mx-auto bg-[#F8FAFC] p-8 rounded-2xl shadow hover:shadow-xl transition">
            <p className="text-lg italic text-[#334155]">
              “En 15 minutes, j’ai créé un site magnifique pour mon café. Mes clients peuvent voir ma carte et mes horaires en ligne. Un vrai plus !”
            </p>
            <p className="mt-4 font-semibold text-[#1A4D8C]">— Karim, Café à Tunis</p>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="py-16 bg-[#F8FAFC]">
        <div className="container mx-auto px-4 max-w-4xl">
          <h2 className="text-3xl font-bold text-center text-[#1A4D8C] mb-12">
            Questions fréquentes
          </h2>
          <div className="space-y-4">
            {[
              {
                q: "Ai-je besoin de compétences techniques pour créer mon site ?",
                a: "Non, absolument pas. WIC-STORE est conçu pour être utilisé par tous, sans aucune connaissance en programmation. L'éditeur visuel vous guide pas à pas."
              },
              {
                q: "Puis-je changer de template après la création ?",
                a: "Oui, vous pouvez changer de template à tout moment depuis votre tableau de bord, sans perdre vos contenus."
              },
              {
                q: "Les sites sont-ils optimisés pour les mobiles ?",
                a: "Tous nos sites sont automatiquement responsives et offrent une expérience parfaite sur smartphone, tablette et ordinateur."
              },
              {
                q: "Quels modes de paiement acceptez-vous ?",
                a: "Nous acceptons les cartes bancaires, paiement via mobile (flouss, d17) et virement bancaire. L'abonnement est mensuel sans engagement."
              },
              {
                q: "Puis-je utiliser mon propre nom de domaine ?",
                a: "Oui, avec les offres Standard et Premium vous pouvez connecter votre propre domaine. L'offre Basique utilise un sous-domaine wicstore.tn."
              },
              {
                q: "Y a-t-il des frais de mise en service ?",
                a: "Non, aucun frais caché. Vous payez uniquement votre abonnement mensuel."
              }
            ].map((item, idx) => (
              <div key={idx} className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition">
                <h3 className="text-lg font-semibold text-[#1A4D8C] mb-2">{item.q}</h3>
                <p className="text-[#334155]">{item.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-16 bg-white">
        <div className="container mx-auto px-4 max-w-3xl">
          <h2 className="text-3xl font-bold text-center text-[#1A4D8C] mb-12">
            Contactez-nous
          </h2>
          <form className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-[#334155] mb-1">Nom complet</label>
                <input type="text" id="name" name="name" className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1A4D8C]" required />
              </div>
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-[#334155] mb-1">Email</label>
                <input type="email" id="email" name="email" className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1A4D8C]" required />
              </div>
            </div>
            <div>
              <label htmlFor="subject" className="block text-sm font-medium text-[#334155] mb-1">Sujet</label>
              <input type="text" id="subject" name="subject" className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1A4D8C]" required />
            </div>
            <div>
              <label htmlFor="message" className="block text-sm font-medium text-[#334155] mb-1">Message</label>
              <textarea id="message" name="message" rows={4} className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1A4D8C]" required></textarea>
            </div>
            <div>
              <button type="submit" className="w-full bg-[#FF6B6B] text-white py-3 rounded-lg font-semibold hover:bg-red-400 transition">
                Envoyer le message
              </button>
            </div>
          </form>
          <div className="mt-8 text-center text-[#334155]">
            <p>Ou écrivez-nous directement à : <a href="mailto:support@wicstore.tn" className="text-[#1A4D8C] underline">support@wicstore.tn</a></p>
            <p className="mt-2">Téléphone : <a href="tel:+21670123456" className="text-[#1A4D8C]">+216 70 123 456</a></p>
          </div>
        </div>
      </section>

      {/* CTA final */}
      <section className="py-16 bg-[#FF6B6B] text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">Prêt à digitaliser votre commerce ?</h2>
          <p className="text-xl mb-8">Rejoignez des centaines de commerçants tunisiens déjà présents en ligne.</p>
          <button className="bg-white text-[#FF6B6B] px-10 py-4 rounded-lg font-bold text-lg hover:bg-gray-100 transition shadow hover:scale-105">
            Créer mon site maintenant
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#1A4D8C] text-white py-8">
        <div className="container mx-auto px-4 text-center">
          <div className="flex justify-center mb-4">
            <Image
              src="/logo.webp"
              alt="WIC-STORE Logo"
              width={120}
              height={40}
              className="h-auto w-auto"
            />
          </div>
          <p>© 2025 WIC-STORE. Tous droits réservés.</p>
          <p className="mt-2 text-sm opacity-80">Une solution WIC DOCTOR pour la digitalisation des commerces tunisiens.</p>
          <div className="flex justify-center gap-4 mt-4">
            <a href="#" className="hover:text-[#FF6B6B] transition">Facebook</a>
            <a href="#" className="hover:text-[#FF6B6B] transition">Instagram</a>
            <a href="#" className="hover:text-[#FF6B6B] transition">LinkedIn</a>
          </div>
        </div>
      </footer>

      {/* Smooth scroll global */}
      <style>{`
        html {
          scroll-behavior: smooth;
        }
      `}</style>
    </div>
  );
} 