"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

export function Hero() {
  const [roomCode, setRoomCode] = useState("");
  const [showJoinInput, setShowJoinInput] = useState(false);

  const handleJoinRoom = () => {
    if (roomCode.trim()) {
      window.location.href = `/join/${roomCode.trim()}`;
    }
  };

  return (
    <section className="min-h-[90vh] flex items-center justify-center px-4 py-20 relative overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Subtle card shapes in background */}
        <div className="absolute -right-20 top-20 w-64 h-80 bg-gradient-to-b from-gold/5 to-transparent rounded-2xl transform rotate-12 blur-2xl" />
        <div className="absolute -left-10 bottom-40 w-48 h-64 bg-gradient-to-t from-crimson/5 to-transparent rounded-2xl transform -rotate-12 blur-2xl" />
      </div>

      <div className="max-w-5xl mx-auto text-center relative z-10">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-2 bg-gold/10 border border-gold/20 rounded-full mb-8">
          <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
          <span className="text-sm text-cream/80 font-crimson-pro">
            +2,500 joueurs actifs
          </span>
        </div>

        {/* Logo */}
        <div className="flex justify-center mb-8">
          <div className="relative w-40 h-40 md:w-44 md:h-44">
            <Image
              src="/logo.png" // <-- remplace par ton fichier: /logo.svg etc
              alt="Carta"
              fill
              priority
              draggable={false}
                    onDragStart={(e) => e.preventDefault()}
              className="select-none pointer-events-none object-contain border-2 border-gold rounded-xl drop-shadow"
            />
          </div>
        </div>

        {/* Main title */}
        <h1 className="font-cinzel text-5xl md:text-7xl lg:text-8xl font-bold text-cream mb-6 tracking-tight">
          Carta
        </h1>

        {/* Subtitle */}
        <p className="font-crimson-pro text-xl md:text-2xl text-cream/80 mb-4 max-w-2xl mx-auto">
          Le jeu de cartes marocain légendaire, maintenant en duel 1v1 sur
          mobile.
        </p>

        {/* Description */}
        <p className="font-crimson-pro text-base md:text-lg text-cream/60 mb-12 max-w-xl mx-auto">
          Créez une room, partagez le lien, et défiez vos amis où qu'ils soient.
          Ronda, Tringa, et toutes les règles que vous connaissez.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
          <a
            href="https://play.google.com/store/apps/details?id=gg.carta.app"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-gold hover-lift group"
          >
            <svg
              className="w-5 h-5 mr-2"
              viewBox="0 0 24 24"
              fill="currentColor"
            >
              <path d="M3,20.5V3.5C3,2.91 3.34,2.39 3.84,2.15L13.69,12L3.84,21.85C3.34,21.6 3,21.09 3,20.5M16.81,15.12L6.05,21.34L14.54,12.85L16.81,15.12M20.16,10.81C20.5,11.08 20.75,11.5 20.75,12C20.75,12.5 20.5,12.92 20.16,13.19L17.89,14.5L15.39,12L17.89,9.5L20.16,10.81M6.05,2.66L16.81,8.88L14.54,11.15L6.05,2.66Z" />
            </svg>
            Google Play
          </a>
          <a
            href="https://apps.apple.com/app/carta-jeu-de-cartes/id123456789"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-gold hover-lift group"
          >
            <svg
              className="w-5 h-5 mr-2"
              viewBox="0 0 24 24"
              fill="currentColor"
            >
              <path d="M18.71,19.5C17.88,20.74 17,21.95 15.66,21.97C14.32,22 13.89,21.18 12.37,21.18C10.84,21.18 10.37,21.95 9.1,22C7.79,22.05 6.8,20.68 5.96,19.47C4.25,17 2.94,12.45 4.7,9.39C5.57,7.87 7.13,6.91 8.82,6.88C10.1,6.86 11.32,7.75 12.11,7.75C12.89,7.75 14.37,6.68 15.92,6.84C16.57,6.87 18.39,7.1 19.56,8.82C19.47,8.88 17.39,10.1 17.41,12.63C17.44,15.65 20.06,16.66 20.09,16.67C20.06,16.74 19.67,18.11 18.71,19.5M13,3.5C13.73,2.67 14.94,2.04 15.94,2C16.07,3.17 15.6,4.35 14.9,5.19C14.21,6.04 13.07,6.7 11.95,6.61C11.8,5.46 12.36,4.26 13,3.5Z" />
            </svg>
            App Store
          </a>
        </div>

        {/* Secondary CTA - Join Room */}
        <div className="mb-16">
          {!showJoinInput ? (
            <button
              onClick={() => setShowJoinInput(true)}
              className="text-gold hover:text-gold-light transition-colors font-crimson-pro text-lg underline decoration-gold/50 underline-offset-4"
            >
              J'ai un code d'invitation →
            </button>
          ) : (
            <div className="flex flex-col sm:flex-row gap-3 justify-center items-center max-w-md mx-auto">
              <input
                type="text"
                value={roomCode}
                onChange={(e) => setRoomCode(e.target.value.toUpperCase())}
                placeholder="CODE DE LA ROOM"
                className="w-full sm:w-auto px-4 py-3 bg-navy-light border border-gold/30 rounded-lg text-cream font-mono text-center tracking-widest placeholder:text-cream/30 focus:outline-none focus:border-gold/60"
                maxLength={8}
                onKeyDown={(e) => e.key === "Enter" && handleJoinRoom()}
              />
              <button onClick={handleJoinRoom} className="btn-secondary px-6">
                Rejoindre
              </button>
            </div>
          )}
        </div>

        {/* App Preview Mockup — iPhone SE ratio */}
        <div className="relative mx-auto w-[280px] sm:w-[320px]">
          {/* iPhone SE frame */}
          <div className="relative rounded-[3rem] bg-[#d7d7d725] p-[6px] shadow-2xl">
            {/* Inner metal rim */}
            <div className="rounded-[3rem] bg-[#bfc1c413] p-[3px]">
              {/* Black bezel */}
              <div className="relative rounded-[2.75rem] bg-black pt-[54px] pb-[74px] px-[14px]">
                {/* Top: camera + speaker */}
                <div className="absolute top-[18px] left-0 right-0 flex items-center justify-center">
                  <div className="relative w-[160px] h-[22px]">
                    {/* camera */}
                    <div className="absolute left-[10px] top-1/2 -translate-y-1/2 w-[10px] h-[10px] rounded-full bg-[#0b0f1a] shadow-[0_0_0_2px_rgba(255,255,255,0.06)]" />
                    <div className="absolute left-[12px] top-1/2 -translate-y-1/2 w-[6px] h-[6px] rounded-full bg-[#2f6bff]/60" />
                    {/* speaker */}
                    <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[74px] h-[7px] rounded-full bg-[#1c1c1c]" />
                    <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[70px] h-[3px] rounded-full bg-black/60" />
                  </div>
                </div>

                {/* Screen (iPhone SE ratio: 750/1334) */}
                <div className="relative mx-auto w-full overflow-hidden bg-navy aspect-[750/1299]">
                  {/* Ton screenshot */}
                  <Image
                    src="/app-preview.jpeg"
                    alt="Aperçu de l'application Carta"
                    fill
                    priority
                    draggable={false}
                    onDragStart={(e) => e.preventDefault()}
                    sizes="(max-width: 640px) 280px, 320px"
                    className="select-none pointer-events-none object-cover"
                  />
                </div>

                {/* Home button */}
                <div className="absolute bottom-[12px] left-1/2 -translate-x-1/2">
                  <div className="w-[50px] h-[50px] rounded-full bg-black shadow-[inset_0_0_0_3px_rgba(255,255,255,0.08)] flex items-center justify-center">
                    {/* <div className="w-[22px] h-[22px] rounded-md border border-white/10" /> */}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Soft glow */}
          <div className="absolute inset-0 -z-10 rounded-[3.2rem] bg-gold/10 blur-3xl" />
        </div>

        {/* Trust indicators */}
        <div className="mt-12 flex flex-wrap justify-center gap-8 text-cream/50 text-sm font-crimson-pro">
          <div className="flex items-center gap-2">
            <svg
              className="w-4 h-4 text-gold"
              fill="currentColor"
              viewBox="0 0 20 20"
            >
              <path
                fillRule="evenodd"
                d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                clipRule="evenodd"
              />
            </svg>
            <span>100% Gratuit</span>
          </div>
          <div className="flex items-center gap-2">
            <svg
              className="w-4 h-4 text-gold"
              fill="currentColor"
              viewBox="0 0 20 20"
            >
              <path
                fillRule="evenodd"
                d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                clipRule="evenodd"
              />
            </svg>
            <span>Sans publicité</span>
          </div>
          <div className="flex items-center gap-2">
            <svg
              className="w-4 h-4 text-gold"
              fill="currentColor"
              viewBox="0 0 20 20"
            >
              <path
                fillRule="evenodd"
                d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                clipRule="evenodd"
              />
            </svg>
            <span>Parties en temps réel</span>
          </div>
        </div>
      </div>
    </section>
  );
}
