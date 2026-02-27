"use client";

import Image from "next/image";

export function About() {
  return (
    <section id="about" className="py-24 px-4 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-0 w-64 h-64 bg-crimson/5 rounded-full blur-3xl" />
        <div className="absolute top-1/4 right-0 w-48 h-48 bg-gold/5 rounded-full blur-3xl" />
      </div>

      <div className="max-w-5xl mx-auto relative">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Visual - Playing cards illustration */}
          <div className="relative order-2 md:order-1">
            <div className="aspect-square max-w-sm mx-auto relative">
              {/* Card stack visual */}
              <div className="absolute inset-0 flex items-center justify-center">
                {/* Background glow */}
                <div className="absolute w-48 h-48 bg-gold/10 rounded-full blur-2xl" />

                {/* Cards */}
                <div className="relative w-35 aspect-[2/3]">
                  {/* Back cards */}
                  <div className="absolute inset-0 bg-gradient-to-br from-crimson to-crimson-light rounded-xl transform -rotate-12 -translate-x-4 shadow-xl border border-crimson/30">
                    <div className="absolute inset-2 border border-cream/20 rounded-lg" />
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="w-12 h-12 border-2 border-cream/30 rounded-full flex items-center justify-center">
                        <span className="font-cinzel text-cream/50 text-xl">
                          C
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="absolute inset-0 bg-gradient-to-br from-navy-light to-navy rounded-xl transform rotate-6 translate-x-4 shadow-xl border border-gold/20">
                    <div className="absolute inset-2 border border-gold/10 rounded-lg" />
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="w-12 h-12 border-2 border-gold/30 rounded-full flex items-center justify-center">
                        <span className="font-cinzel text-gold/50 text-xl">
                          C
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Front card (image) */}
                  <div className="absolute inset-0 rounded-xl shadow-2xl border border-gold/30 overflow-hidden transform hover:scale-105 transition-transform">
                    <Image
                      src="/front-card.png" // <-- ton fichier dans /public
                      alt="Carte 7 de carreau"
                      fill
                      priority={false}
                      draggable={false}
                      onDragStart={(e) => e.preventDefault()}
                      sizes="(max-width: 768px) 128px, 128px"
                      className="select-none pointer-events-none object-cover"
                    />
                  </div>
                </div>
              </div>

              {/* Decorative elements */}
              <div className="absolute top-4 right-4 w-3 h-3 bg-gold rounded-full animate-pulse" />
              <div
                className="absolute bottom-8 left-8 w-2 h-2 bg-crimson rounded-full animate-pulse"
                style={{ animationDelay: "0.5s" }}
              />
            </div>
          </div>

          {/* Content */}
          <div className="order-1 md:order-2">
            <h2 className="font-cinzel text-3xl md:text-4xl font-bold text-cream mb-6">
              Un jeu ancré dans la tradition
            </h2>

            <div className="space-y-4 font-crimson-pro text-cream/70 leading-relaxed">
              <p>
                <span className="text-gold font-semibold">Carta</span>, aussi
                connu sous le nom de <span className="text-gold">Ronda</span>,
                est bien plus qu'un simple jeu de cartes. C'est une tradition
                marocaine qui se transmet de génération en génération, des cafés
                de Casablanca aux terrasses de Marrakech.
              </p>

              <p>
                Notre mission est simple : permettre à tous les Marocains du
                monde de jouer à Carta, seuls ou ensemble. Entraînez-vous contre
                nos personnages IA hors-ligne, affrontez des joueurs du monde
                entier en matchmaking, ou créez une room privée pour retrouver
                vos amis et votre famille, même séparés par des milliers de
                kilomètres.
              </p>

              <p>
                Nous avons recréé fidèlement les règles authentiques du jeu,
                avec toutes les subtilités que les vrais joueurs connaissent :
                la <span className="text-cream">Ronda</span>, la{" "}
                <span className="text-cream">Tringa</span>, et bien sûr, le
                plaisir de capturer les cartes de son adversaire.
              </p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4 mt-8 pt-8 border-t border-gold/10">
              <div className="text-center">
                <div className="font-cinzel text-2xl md:text-3xl font-bold text-gold">
                  2.5K+
                </div>
                <div className="font-crimson-pro text-sm text-cream/50">
                  Joueurs actifs
                </div>
              </div>
              <div className="text-center">
                <div className="font-cinzel text-2xl md:text-3xl font-bold text-gold">
                  50K+
                </div>
                <div className="font-crimson-pro text-sm text-cream/50">
                  Parties jouées
                </div>
              </div>
              <div className="text-center">
                <div className="font-cinzel text-2xl md:text-3xl font-bold text-gold">
                  4.8
                </div>
                <div className="font-crimson-pro text-sm text-cream/50">
                  Note moyenne
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
