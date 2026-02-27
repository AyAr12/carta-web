"use client";

import { useState } from "react";

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const faqs = [
    {
      category: "Le jeu",
      question: "C'est quoi Carta exactement ?",
      answer:
        "Carta est la version numérique du jeu de cartes marocain traditionnel, aussi connu sous le nom de \"Ronda\". C'est un jeu de stratégie où deux joueurs s'affrontent pour capturer des cartes et marquer des points. Notre app vous permet de jouer seul contre des bots, contre un joueur aléatoire en ligne, ou avec vos amis via des rooms privées.",
    },
    {
      category: "Le jeu",
      question: "Quels sont les modes de jeu disponibles ?",
      answer:
        "Carta propose trois modes : (1) Mode hors-ligne contre des bots avec différents niveaux de difficulté — parfait pour s'entraîner ou jouer sans connexion. (2) Matchmaking aléatoire pour affronter des joueurs du monde entier. (3) Rooms privées pour inviter vos amis via un lien partageable.",
    },
    {
      category: "Le jeu",
      question: "Quelles sont les règles ?",
      answer:
        "Le jeu se joue avec un deck de 40 cartes espagnoles. Le but est de capturer des cartes en faisant correspondre la valeur de votre carte avec celle sur la table. Les combinaisons spéciales comme la Ronda (paire en main) et la Tringa (trois cartes identiques) rapportent des points bonus. Une partie complète va jusqu'à 21 ou 31 points selon vos préférences.",
    },
    {
      category: "Technique",
      question: "Puis-je jouer sans connexion internet ?",
      answer:
        "Oui ! Le mode hors-ligne vous permet de jouer contre des personnages IA à tout moment, même sans connexion. Parfait pour les trajets en avion, le métro, ou quand vous n'avez pas de réseau. Seuls les modes en ligne (matchmaking et rooms privées) nécessitent une connexion.",
    },
    {
      category: "Technique",
      question: "Comment rejoindre une room privée ?",
      answer:
        "Demandez à votre ami de vous partager le lien de la room. Cliquez simplement sur le lien et vous serez automatiquement redirigé vers l'app Carta. Si l'app n'est pas installée, vous serez d'abord guidé vers le store pour l'installer. Vous pouvez aussi entrer manuellement le code de 4 caractères dans l'app.",
    },
    {
      category: "Technique",
      question: "Le lien WhatsApp ne fonctionne pas ?",
      answer:
        "Assurez-vous que l'app Carta est bien installée sur votre téléphone. Si le problème persiste, ouvrez le lien dans votre navigateur (Safari ou Chrome) au lieu de l'aperçu WhatsApp. Vous pouvez aussi copier le code affiché et le renseigner manuellement dans l'app.",
    },
    {
      category: "Compte",
      question: "Dois-je créer un compte ?",
      answer:
        "Non ! Vous pouvez commencer à jouer immédiatement sans inscription. Un profil anonyme est créé automatiquement. Si vous souhaitez sauvegarder vos statistiques et votre progression sur plusieurs appareils, vous pourrez optionnellement créer un compte plus tard.",
    },
    {
      category: "Compte",
      question: "L'app est-elle gratuite ?",
      answer:
        "Oui, Carta est 100% gratuit. Tous les modes de jeu (hors-ligne, matchmaking, rooms privées) sont accessibles gratuitement. Des options cosmétiques (avatars, dos de cartes) pourront être proposées à l'avenir pour soutenir le développement.",
    },
    {
      category: "Autre",
      question: "Qui sont les personnages bots ?",
      answer:
        "Les bots sont des adversaires IA avec des personnalités et niveaux de difficulté variés. Du débutant qui fait des erreurs au maître stratège qui anticipe vos coups, chaque personnage offre un défi différent. Parfait pour s'entraîner avant d'affronter de vrais joueurs !",
    },
  ];

  // Group FAQs by category
  const categories = [...new Set(faqs.map((faq) => faq.category))];

  return (
    <section id="faq" className="py-24 px-4 relative overflow-hidden">
      <div className="max-w-3xl mx-auto">
        {/* Section header */}
        <div className="text-center mb-16">
          <h2 className="font-cinzel text-3xl md:text-4xl font-bold text-cream mb-4">
            Questions fréquentes
          </h2>
          <p className="font-crimson-pro text-lg text-cream/60">
            Tout ce que vous devez savoir avant de commencer
          </p>
        </div>

        {/* FAQ list */}
        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="border border-gold/10 rounded-xl overflow-hidden hover:border-gold/20 transition-colors"
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full px-6 py-4 bg-navy-light/30 hover:bg-navy-light/50 text-left flex items-center justify-between transition-colors"
              >
                <div className="flex items-center gap-4">
                  <span className="text-xs font-crimson-pro text-gold/60 uppercase tracking-wider hidden sm:block">
                    {faq.category}
                  </span>
                  <span className="font-crimson-pro text-lg text-cream">
                    {faq.question}
                  </span>
                </div>
                <span
                  className={`text-gold transition-transform duration-300 flex-shrink-0 ml-4 ${
                    openIndex === index ? "rotate-180" : ""
                  }`}
                >
                  <svg
                    className="w-5 h-5"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M19 9l-7 7-7-7"
                    />
                  </svg>
                </span>
              </button>

              {/* Answer */}
              <div
                className={`overflow-hidden transition-all duration-300 ${
                  openIndex === index ? "max-h-96" : "max-h-0"
                }`}
              >
                <div className="px-6 py-4 bg-navy-dark/30 border-t border-gold/5">
                  <p className="font-crimson-pro text-cream/70 leading-relaxed">
                    {faq.answer}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Contact CTA */}
        <div className="mt-12 text-center">
          <p className="font-crimson-pro text-cream/60 mb-4">
            Vous avez une autre question ?
          </p>
          <a
            href="mailto:contact@carta.gg"
            className="inline-flex items-center gap-2 text-gold hover:text-gold-light transition-colors font-crimson-pro"
          >
            <svg
              className="w-5 h-5"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
              />
            </svg>
            Contactez-nous
          </a>
        </div>
      </div>
    </section>
  );
}
