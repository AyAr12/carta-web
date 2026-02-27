"use client";

export function GameModes() {
  const modes = [
    {
      title: "Hors-ligne",
      subtitle: "vs Bots",
      description:
        "Jouez n'importe où, même sans connexion. Affrontez des personnages IA avec différents niveaux de difficulté.",
      icon: (
        <svg
          className="w-10 h-10"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M9.75 3.104v5.714a2.25 2.25 0 01-.659 1.591L5 14.5M9.75 3.104c-.251.023-.501.05-.75.082m.75-.082a24.301 24.301 0 014.5 0m0 0v5.714c0 .597.237 1.17.659 1.591L19.8 15.3M14.25 3.104c.251.023.501.05.75.082M19.8 15.3l-1.57.393A9.065 9.065 0 0112 15a9.065 9.065 0 00-6.23.693L5 14.5m14.8.8l1.402 1.402c1.232 1.232.65 3.318-1.067 3.611A48.309 48.309 0 0112 21c-2.773 0-5.491-.235-8.135-.687-1.718-.293-2.3-2.379-1.067-3.61L5 14.5"
          />
        </svg>
      ),
      features: ["Sans internet", "5 personnages", "3 difficultés"],
      color: "crimson",
    },
    {
      title: "Matchmaking",
      subtitle: "Joueur aléatoire",
      description:
        "Trouvez un adversaire en quelques secondes parmi les joueurs en ligne du monde entier.",
      icon: (
        <svg
          className="w-10 h-10"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M12 21a9.004 9.004 0 008.716-6.747M12 21a9.004 9.004 0 01-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3m0 0a8.997 8.997 0 017.843 4.582M12 3a8.997 8.997 0 00-7.843 4.582m15.686 0A11.953 11.953 0 0112 10.5c-2.998 0-5.74-1.1-7.843-2.918m15.686 0A8.959 8.959 0 0121 12c0 .778-.099 1.533-.284 2.253m0 0A17.919 17.919 0 0112 16.5c-3.162 0-6.133-.815-8.716-2.247m0 0A9.015 9.015 0 013 12c0-1.605.42-3.113 1.157-4.418"
          />
        </svg>
      ),
      features: ["Connexion rapide", "Joueurs mondiaux", "Classement ELO"],
      color: "gold",
      popular: true,
    },
    {
      title: "Room privée",
      subtitle: "Avec vos amis",
      description:
        "Créez une room et partagez le lien. Vos amis rejoignent en un clic, sans inscription.",
      icon: (
        <svg
          className="w-10 h-10"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M18 18.72a9.094 9.094 0 003.741-.479 3 3 0 00-4.682-2.72m.94 3.198l.001.031c0 .225-.012.447-.037.666A11.944 11.944 0 0112 21c-2.17 0-4.207-.576-5.963-1.584A6.062 6.062 0 016 18.719m12 0a5.971 5.971 0 00-.941-3.197m0 0A5.995 5.995 0 0012 12.75a5.995 5.995 0 00-5.058 2.772m0 0a3 3 0 00-4.681 2.72 8.986 8.986 0 003.74.477m.94-3.197a5.971 5.971 0 00-.94 3.197M15 6.75a3 3 0 11-6 0 3 3 0 016 0zm6 3a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0zm-13.5 0a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0z"
          />
        </svg>
      ),
      features: ["Lien partageable", "WhatsApp & SMS", "Privé & sécurisé"],
      color: "forest",
    },
  ];

  return (
    <section
      id="modes"
      className="py-24 px-4 relative overflow-hidden bg-navy-dark/50"
    >
      <div className="max-w-6xl mx-auto">
        {/* Section header */}
        <div className="text-center mb-16">
          <h2 className="font-cinzel text-3xl md:text-4xl font-bold text-cream mb-4">
            3 façons de jouer
          </h2>
          <p className="font-crimson-pro text-lg text-cream/60 max-w-2xl mx-auto">
            Seul contre l'IA, contre le monde entier, ou avec vos proches. À
            vous de choisir.
          </p>
        </div>

        {/* Modes grid */}
        <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
          {modes.map((mode, index) => (
            <div
              key={index}
              className={`relative group rounded-2xl p-6 lg:p-8 border transition-all duration-300 hover:-translate-y-1 ${
                mode.popular
                  ? "bg-gradient-to-b from-gold/10 to-transparent border-gold/40"
                  : "bg-navy-light/30 border-gold/10 hover:border-gold/25"
              }`}
            >
              {/* Popular badge */}
              {mode.popular && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                  <span className="px-3 py-1 bg-gold text-ink text-xs font-bold rounded-full">
                    POPULAIRE
                  </span>
                </div>
              )}

              {/* Icon */}
              <div
                className={`w-16 h-16 rounded-2xl flex items-center justify-center mb-6 ${
                  mode.color === "gold"
                    ? "bg-gold/20 text-gold"
                    : mode.color === "crimson"
                      ? "bg-crimson/20 text-crimson"
                      : "bg-green-500/20 text-green-400"
                }`}
              >
                {mode.icon}
              </div>

              {/* Title */}
              <div className="mb-4">
                <h3 className="font-cinzel text-2xl font-bold text-cream">
                  {mode.title}
                </h3>
                <p
                  className={`font-crimson-pro text-sm ${
                    mode.color === "gold"
                      ? "text-gold"
                      : mode.color === "crimson"
                        ? "text-crimson"
                        : "text-green-400"
                  }`}
                >
                  {mode.subtitle}
                </p>
              </div>

              {/* Description */}
              <p className="font-crimson-pro text-cream/60 leading-relaxed mb-6">
                {mode.description}
              </p>

              {/* Features list */}
              <ul className="space-y-2">
                {mode.features.map((feature, i) => (
                  <li
                    key={i}
                    className="flex items-center gap-2 text-sm font-crimson-pro text-cream/70"
                  >
                    <svg
                      className={`w-4 h-4 flex-shrink-0 ${
                        mode.color === "gold"
                          ? "text-gold"
                          : mode.color === "crimson"
                            ? "text-crimson"
                            : "text-green-400"
                      }`}
                      viewBox="0 0 20 20"
                      fill="currentColor"
                    >
                      <path
                        fillRule="evenodd"
                        d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                        clipRule="evenodd"
                      />
                    </svg>
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
