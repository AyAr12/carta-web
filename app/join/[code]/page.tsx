"use client";

import { useEffect, useState, useCallback } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";

type Platform = "ios" | "android" | "desktop";
type AppOpenStatus = "idle" | "attempting" | "failed";

// Configuration des URLs
const CONFIG = {
  // Deep link scheme de l'app
  appScheme: "carta",

  // Universal links
  universalLink: (code: string) => `https://carta.club/join/${code}`,

  // Store URLs
  stores: {
    ios: "https://apps.apple.com/app/carta-jeu-de-cartes/id123456789", // TODO: Remplacer par votre ID
    android: "https://play.google.com/store/apps/details?id=club.carta.app",
  },

  // Timeout avant de considérer que l'app n'est pas installée
  appOpenTimeout: 1500,
};

/**
 * Détecte la plateforme de l'utilisateur
 */
function detectPlatform(): Platform {
  if (typeof window === "undefined") return "desktop";

  const ua = navigator.userAgent.toLowerCase();

  if (/iphone|ipad|ipod/.test(ua)) {
    return "ios";
  }

  if (/android/.test(ua)) {
    return "android";
  }

  return "desktop";
}

/**
 * Génère le deep link pour l'app
 */
function getDeepLink(code: string): string {
  return `${CONFIG.appScheme}://join/${code}`;
}

/**
 * Génère l'URL du store selon la plateforme
 */
function getStoreUrl(platform: Platform): string {
  if (platform === "ios") return CONFIG.stores.ios;
  if (platform === "android") return CONFIG.stores.android;
  return CONFIG.stores.ios; // Fallback
}

export default function JoinPage() {
  const params = useParams();
  const code = (params.code as string)?.toUpperCase() || "";

  const [platform, setPlatform] = useState<Platform>("desktop");
  const [appOpenStatus, setAppOpenStatus] = useState<AppOpenStatus>("idle");
  const [hasCopied, setHasCopied] = useState(false);
  const [showManualInstructions, setShowManualInstructions] = useState(false);

  // Détecter la plateforme au montage
  useEffect(() => {
    setPlatform(detectPlatform());
  }, []);

  // Tenter d'ouvrir l'app automatiquement sur mobile
  useEffect(() => {
    if (!code || platform === "desktop") return;

    // Petit délai pour laisser la page se charger
    const timer = setTimeout(() => {
      attemptOpenApp();
    }, 500);

    return () => clearTimeout(timer);
  }, [code, platform]);

  /**
   * Tente d'ouvrir l'app native
   *
   * Stratégie:
   * 1. Sur iOS: utiliser Universal Links (https://carta.club/join/CODE)
   * 2. Sur Android: utiliser Intent URL ou custom scheme
   * 3. Fallback: custom scheme (carta://join/CODE)
   */
  const attemptOpenApp = useCallback(() => {
    if (!code) return;

    setAppOpenStatus("attempting");

    const deepLink = getDeepLink(code);
    const universalLink = CONFIG.universalLink(code);
    const startTime = Date.now();

    // Méthode 1: Essayer le custom scheme
    // Sur iOS/Android, si l'app est installée, elle va s'ouvrir
    // Sinon, rien ne se passe (pas d'erreur visible)

    if (platform === "android") {
      // Sur Android, on peut utiliser un intent:// URL pour plus de fiabilité
      const intentUrl = `intent://join/${code}#Intent;scheme=${CONFIG.appScheme};package=club.carta.app;end`;

      // Essayer d'abord l'intent
      window.location.href = intentUrl;
    } else {
      // Sur iOS, utiliser le custom scheme directement
      window.location.href = deepLink;
    }

    // Vérifier si l'app s'est ouverte après un délai
    // Si on est toujours sur la page, l'app n'est pas installée
    const checkTimer = setTimeout(() => {
      // Si moins de temps s'est écoulé que prévu, l'app s'est probablement ouverte
      // (la page a été mise en arrière-plan)
      const elapsed = Date.now() - startTime;

      if (
        document.visibilityState === "visible" &&
        elapsed >= CONFIG.appOpenTimeout - 100
      ) {
        setAppOpenStatus("failed");
        setShowManualInstructions(true);
      }
    }, CONFIG.appOpenTimeout);

    // Écouter si la page perd le focus (= app ouverte)
    const handleVisibilityChange = () => {
      if (document.visibilityState === "hidden") {
        clearTimeout(checkTimer);
        setAppOpenStatus("idle");
      }
    };

    document.addEventListener("visibilitychange", handleVisibilityChange);

    return () => {
      clearTimeout(checkTimer);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
    };
  }, [code, platform]);

  /**
   * Ouvrir manuellement l'app
   */
  const handleOpenApp = useCallback(() => {
    if (!code) return;

    const deepLink = getDeepLink(code);

    if (platform === "android") {
      const intentUrl = `intent://join/${code}#Intent;scheme=${CONFIG.appScheme};package=club.carta.app;S.browser_fallback_url=${encodeURIComponent(getStoreUrl("android"))};end`;
      window.location.href = intentUrl;
    } else {
      window.location.href = deepLink;

      // Fallback vers le store après un délai
      setTimeout(() => {
        if (document.visibilityState === "visible") {
          window.location.href = getStoreUrl(platform);
        }
      }, CONFIG.appOpenTimeout);
    }
  }, [code, platform]);

  /**
   * Rediriger vers le store
   */
  const handleGoToStore = useCallback(() => {
    window.location.href = getStoreUrl(platform);
  }, [platform]);

  /**
   * Copier le code dans le presse-papier
   */
  const handleCopyCode = useCallback(async () => {
    if (!code) return;

    try {
      await navigator.clipboard.writeText(code);
      setHasCopied(true);
      setTimeout(() => setHasCopied(false), 2000);
    } catch (err) {
      // Fallback pour les navigateurs plus anciens
      const textArea = document.createElement("textarea");
      textArea.value = code;
      document.body.appendChild(textArea);
      textArea.select();
      document.execCommand("copy");
      document.body.removeChild(textArea);
      setHasCopied(true);
      setTimeout(() => setHasCopied(false), 2000);
    }
  }, [code]);

  /**
   * Copier le lien complet
   */
  const handleCopyLink = useCallback(async () => {
    const link = CONFIG.universalLink(code);

    try {
      await navigator.clipboard.writeText(link);
      setHasCopied(true);
      setTimeout(() => setHasCopied(false), 2000);
    } catch (err) {
      console.error("Failed to copy:", err);
    }
  }, [code]);

  // Contenu selon le statut
  const renderContent = () => {
    // Chargement / Tentative d'ouverture
    if (appOpenStatus === "attempting") {
      return (
        <div className="text-center mb-8 animate-pulse">
          <div className="w-16 h-16 mx-auto mb-6 rounded-full border-4 border-gold border-t-transparent animate-spin" />
          <h2 className="font-cinzel text-2xl font-bold text-cream mb-2">
            Ouverture de Carta...
          </h2>
          <p className="font-crimson-pro text-cream/60">
            Redirection vers l'application
          </p>
        </div>
      );
    }

    return (
      <>
        {/* Header */}
        <div className="text-center mb-8">
          <div className="text-5xl mb-4">🎴</div>
          <h1 className="font-cinzel text-3xl font-bold text-cream mb-2">
            Invitation Carta
          </h1>
          <p className="font-crimson-pro text-cream/60">
            Vous êtes invité(e) à rejoindre une partie
          </p>
        </div>

        {/* Code de la room */}
        <div className="bg-navy-dark/80 rounded-2xl p-6 mb-6 border border-gold/20">
          <p className="text-sm text-cream/50 font-crimson-pro mb-2 uppercase tracking-wider text-center">
            Code de la room
          </p>
          <div className="flex items-center justify-center gap-3">
            <code className="font-mono text-4xl font-bold text-gold tracking-[0.3em]">
              {code}
            </code>
            <button
              onClick={handleCopyCode}
              className="p-2 rounded-lg bg-gold/10 hover:bg-gold/20 text-gold transition-colors"
              title="Copier le code"
            >
              {hasCopied ? (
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
                    d="M5 13l4 4L19 7"
                  />
                </svg>
              ) : (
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
                    d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z"
                  />
                </svg>
              )}
            </button>
          </div>
        </div>

        {/* Boutons d'action - Mobile */}
        {platform !== "desktop" && (
          <div className="space-y-3 mb-6">
            <button
              onClick={handleOpenApp}
              className="w-full py-4 px-6 bg-gradient-to-r from-gold to-gold-dark text-ink font-bold rounded-xl hover:opacity-90 transition-opacity flex items-center justify-center gap-2"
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
                  d="M14 5l7 7m0 0l-7 7m7-7H3"
                />
              </svg>
              Ouvrir dans Carta
            </button>

            <button
              onClick={handleGoToStore}
              className="w-full py-4 px-6 bg-cream/10 text-cream font-semibold rounded-xl hover:bg-cream/20 transition-colors border border-cream/20"
            >
              {platform === "ios" ? (
                <span className="flex items-center justify-center gap-2">
                  <svg
                    className="w-5 h-5"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                  >
                    <path d="M18.71,19.5C17.88,20.74 17,21.95 15.66,21.97C14.32,22 13.89,21.18 12.37,21.18C10.84,21.18 10.37,21.95 9.1,22C7.79,22.05 6.8,20.68 5.96,19.47C4.25,17 2.94,12.45 4.7,9.39C5.57,7.87 7.13,6.91 8.82,6.88C10.1,6.86 11.32,7.75 12.11,7.75C12.89,7.75 14.37,6.68 15.92,6.84C16.57,6.87 18.39,7.1 19.56,8.82C19.47,8.88 17.39,10.1 17.41,12.63C17.44,15.65 20.06,16.66 20.09,16.67C20.06,16.74 19.67,18.11 18.71,19.5M13,3.5C13.73,2.67 14.94,2.04 15.94,2C16.07,3.17 15.6,4.35 14.9,5.19C14.21,6.04 13.07,6.7 11.95,6.61C11.8,5.46 12.36,4.26 13,3.5Z" />
                  </svg>
                  Télécharger sur l'App Store
                </span>
              ) : (
                <span className="flex items-center justify-center gap-2">
                  <svg
                    className="w-5 h-5"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                  >
                    <path d="M3,20.5V3.5C3,2.91 3.34,2.39 3.84,2.15L13.69,12L3.84,21.85C3.34,21.6 3,21.09 3,20.5M16.81,15.12L6.05,21.34L14.54,12.85L16.81,15.12M20.16,10.81C20.5,11.08 20.75,11.5 20.75,12C20.75,12.5 20.5,12.92 20.16,13.19L17.89,14.5L15.39,12L17.89,9.5L20.16,10.81M6.05,2.66L16.81,8.88L14.54,11.15L6.05,2.66Z" />
                  </svg>
                  Télécharger sur Google Play
                </span>
              )}
            </button>
          </div>
        )}

        {/* Boutons d'action - Desktop */}
        {platform === "desktop" && (
          <div className="space-y-4 mb-6">
            <p className="text-center text-cream/60 font-crimson-pro">
              Scannez ce code QR avec votre téléphone ou téléchargez l'app :
            </p>

            <div className="flex gap-3">
              <a
                href={CONFIG.stores.ios}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 py-3 px-4 bg-cream/10 text-cream font-semibold rounded-xl hover:bg-cream/20 transition-colors border border-cream/20 flex items-center justify-center gap-2"
              >
                <svg
                  className="w-5 h-5"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                >
                  <path d="M18.71,19.5C17.88,20.74 17,21.95 15.66,21.97C14.32,22 13.89,21.18 12.37,21.18C10.84,21.18 10.37,21.95 9.1,22C7.79,22.05 6.8,20.68 5.96,19.47C4.25,17 2.94,12.45 4.7,9.39C5.57,7.87 7.13,6.91 8.82,6.88C10.1,6.86 11.32,7.75 12.11,7.75C12.89,7.75 14.37,6.68 15.92,6.84C16.57,6.87 18.39,7.1 19.56,8.82C19.47,8.88 17.39,10.1 17.41,12.63C17.44,15.65 20.06,16.66 20.09,16.67C20.06,16.74 19.67,18.11 18.71,19.5M13,3.5C13.73,2.67 14.94,2.04 15.94,2C16.07,3.17 15.6,4.35 14.9,5.19C14.21,6.04 13.07,6.7 11.95,6.61C11.8,5.46 12.36,4.26 13,3.5Z" />
                </svg>
                iOS
              </a>
              <a
                href={CONFIG.stores.android}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 py-3 px-4 bg-cream/10 text-cream font-semibold rounded-xl hover:bg-cream/20 transition-colors border border-cream/20 flex items-center justify-center gap-2"
              >
                <svg
                  className="w-5 h-5"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                >
                  <path d="M3,20.5V3.5C3,2.91 3.34,2.39 3.84,2.15L13.69,12L3.84,21.85C3.34,21.6 3,21.09 3,20.5M16.81,15.12L6.05,21.34L14.54,12.85L16.81,15.12M20.16,10.81C20.5,11.08 20.75,11.5 20.75,12C20.75,12.5 20.5,12.92 20.16,13.19L17.89,14.5L15.39,12L17.89,9.5L20.16,10.81M6.05,2.66L16.81,8.88L14.54,11.15L6.05,2.66Z" />
                </svg>
                Android
              </a>
            </div>
          </div>
        )}

        {/* Instructions manuelles */}
        {showManualInstructions && (
          <div className="bg-crimson/10 border border-crimson/20 rounded-xl p-4 mb-6">
            <p className="text-sm text-cream/80 font-crimson-pro">
              <span className="font-bold text-crimson">
                L'app ne s'ouvre pas ?
              </span>
              <br />
              Ouvrez Carta manuellement et entrez le code{" "}
              <span className="font-mono font-bold text-gold">{code}</span> pour
              rejoindre la partie.
            </p>
          </div>
        )}

        {/* Aide */}
        <div className="border-t border-gold/10 pt-6">
          <button
            onClick={() => setShowManualInstructions(!showManualInstructions)}
            className="text-sm text-cream/50 hover:text-cream/70 font-crimson-pro transition-colors"
          >
            {showManualInstructions ? "Masquer l'aide" : "Besoin d'aide ?"}
          </button>
        </div>
      </>
    );
  };

  return (
    <main className="min-h-screen bg-navy flex flex-col">
      {/* Background */}
      <div className="fixed inset-0 bg-gradient-to-b from-navy-dark via-navy to-navy-dark pointer-events-none" />

      {/* Header */}
      <header className="relative z-10 p-4">
        <Link href="/" className="font-cinzel text-xl font-bold text-gold">
          Carta
        </Link>
      </header>

      {/* Content */}
      <div className="relative z-10 flex-1 flex items-center justify-center p-4">
        <div className="w-full max-w-md bg-navy-light/50 backdrop-blur-sm rounded-3xl p-8 border border-gold/10">
          {renderContent()}
        </div>
      </div>

      {/* Footer */}
      <footer className="relative z-10 p-4 text-center">
        <Link
          href="/"
          className="text-sm text-cream/40 hover:text-cream/60 font-crimson-pro transition-colors"
        >
          ← Retour à l'accueil
        </Link>
      </footer>
    </main>
  );
}
