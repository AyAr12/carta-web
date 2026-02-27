'use client'

import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import Link from 'next/link'

export default function TermsPage() {
  return (
    <main className="relative min-h-screen bg-navy">
      <div className="fixed inset-0 bg-gradient-to-b from-navy-dark via-navy to-navy-dark pointer-events-none" />
      
      <div className="relative z-10">
        <Navbar />

        <section className="py-20 px-4">
          <div className="max-w-3xl mx-auto">
            {/* Title */}
            <div className="mb-12">
              <h1 className="font-cinzel text-4xl md:text-5xl font-bold text-cream mb-4">
                Conditions d'utilisation
              </h1>
              <p className="text-cream/60 font-crimson-pro text-lg">
                Dernière mise à jour : {new Date().toLocaleDateString('fr-FR')}
              </p>
            </div>

            {/* Content */}
            <div className="space-y-8">
              {/* Section 1 */}
              <section>
                <h2 className="font-cinzel text-xl font-bold text-gold mb-4">
                  1. Acceptation des conditions
                </h2>
                <p className="font-crimson-pro text-cream/70 leading-relaxed">
                  En téléchargeant, installant ou utilisant l'application Carta, vous acceptez 
                  d'être lié par ces conditions d'utilisation. Si vous n'acceptez pas ces conditions, 
                  veuillez ne pas utiliser l'application.
                </p>
              </section>

              {/* Section 2 */}
              <section>
                <h2 className="font-cinzel text-xl font-bold text-gold mb-4">
                  2. Description du service
                </h2>
                <p className="font-crimson-pro text-cream/70 leading-relaxed">
                  Carta est une application mobile gratuite permettant de jouer au jeu de cartes 
                  marocain traditionnel en ligne avec d'autres joueurs. Le service inclut la 
                  création de parties privées, le matchmaking, et le suivi des statistiques.
                </p>
              </section>

              {/* Section 3 */}
              <section>
                <h2 className="font-cinzel text-xl font-bold text-gold mb-4">
                  3. Compte utilisateur
                </h2>
                <div className="font-crimson-pro text-cream/70 leading-relaxed space-y-3">
                  <p>
                    Un profil est créé automatiquement lors de votre première utilisation. Vous êtes 
                    responsable de maintenir la confidentialité de votre compte et de toutes les 
                    activités qui s'y déroulent.
                  </p>
                  <p>
                    Vous vous engagez à ne pas :
                  </p>
                  <ul className="list-disc list-inside space-y-1 ml-4">
                    <li>Créer plusieurs comptes dans le but de tricher</li>
                    <li>Utiliser des logiciels automatisés ou des bots</li>
                    <li>Tenter de perturber le fonctionnement du service</li>
                    <li>Harceler ou insulter d'autres joueurs</li>
                  </ul>
                </div>
              </section>

              {/* Section 4 */}
              <section>
                <h2 className="font-cinzel text-xl font-bold text-gold mb-4">
                  4. Règles de conduite
                </h2>
                <p className="font-crimson-pro text-cream/70 leading-relaxed">
                  Vous vous engagez à utiliser Carta de manière respectueuse. Tout comportement 
                  inapproprié, incluant mais non limité au harcèlement, à la triche, ou à l'utilisation 
                  de langage offensant, peut entraîner la suspension ou la suppression de votre compte.
                </p>
              </section>

              {/* Section 5 */}
              <section>
                <h2 className="font-cinzel text-xl font-bold text-gold mb-4">
                  5. Propriété intellectuelle
                </h2>
                <p className="font-crimson-pro text-cream/70 leading-relaxed">
                  L'application Carta, son design, son code source, et tous les éléments visuels 
                  associés sont la propriété exclusive de Carta. Vous n'êtes pas autorisé à copier, 
                  modifier, distribuer ou créer des œuvres dérivées sans autorisation écrite préalable.
                </p>
              </section>

              {/* Section 6 */}
              <section>
                <h2 className="font-cinzel text-xl font-bold text-gold mb-4">
                  6. Limitation de responsabilité
                </h2>
                <p className="font-crimson-pro text-cream/70 leading-relaxed">
                  Carta est fourni "tel quel" sans garantie d'aucune sorte. Nous ne garantissons pas 
                  que le service sera ininterrompu ou sans erreur. En aucun cas, Carta ne pourra être 
                  tenu responsable de dommages indirects résultant de l'utilisation du service.
                </p>
              </section>

              {/* Section 7 */}
              <section>
                <h2 className="font-cinzel text-xl font-bold text-gold mb-4">
                  7. Modifications
                </h2>
                <p className="font-crimson-pro text-cream/70 leading-relaxed">
                  Nous nous réservons le droit de modifier ces conditions à tout moment. Les 
                  modifications entreront en vigueur dès leur publication. Votre utilisation 
                  continue du service après la publication des modifications constitue votre 
                  acceptation des nouvelles conditions.
                </p>
              </section>

              {/* Section 8 */}
              <section>
                <h2 className="font-cinzel text-xl font-bold text-gold mb-4">
                  8. Contact
                </h2>
                <p className="font-crimson-pro text-cream/70 leading-relaxed">
                  Pour toute question concernant ces conditions, contactez-nous à :
                </p>
                <a 
                  href="mailto:legal@carta.club" 
                  className="font-crimson-pro text-gold hover:text-gold-light transition-colors inline-block mt-2"
                >
                  legal@carta.club
                </a>
              </section>
            </div>

            {/* Back link */}
            <div className="mt-16 pt-8 border-t border-gold/10">
              <Link
                href="/"
                className="inline-flex items-center gap-2 text-gold hover:text-gold-light transition-colors font-crimson-pro"
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                </svg>
                Retour à l'accueil
              </Link>
            </div>
          </div>
        </section>

        <Footer />
      </div>
    </main>
  )
}