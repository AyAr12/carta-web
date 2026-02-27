'use client'

export function HowItWorks() {
  const steps = [
    {
      number: '01',
      title: 'Téléchargez l\'app',
      description: 'Disponible gratuitement sur iOS et Android. Installation en moins d\'une minute.',
      visual: (
        <div className="flex gap-2 mt-4">
          <div className="w-8 h-8 rounded-lg bg-cream/10 flex items-center justify-center">
            <svg className="w-4 h-4 text-cream/60" viewBox="0 0 24 24" fill="currentColor">
              <path d="M17.05 20.28c-.98.95-2.05.8-3.08.35-1.09-.46-2.09-.48-3.24 0-1.44.62-2.2.44-3.06-.35C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.24 2.31-.93 3.57-.84 1.51.12 2.65.72 3.4 1.8-3.12 1.87-2.38 5.98.48 7.13-.57 1.5-1.31 2.99-2.54 4.09l.01-.01zM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25z" />
            </svg>
          </div>
          <div className="w-8 h-8 rounded-lg bg-cream/10 flex items-center justify-center">
            <svg className="w-4 h-4 text-cream/60" viewBox="0 0 24 24" fill="currentColor">
              <path d="M3,20.5V3.5C3,2.91 3.34,2.39 3.84,2.15L13.69,12L3.84,21.85C3.34,21.6 3,21.09 3,20.5M16.81,15.12L6.05,21.34L14.54,12.85L16.81,15.12M20.16,10.81C20.5,11.08 20.75,11.5 20.75,12C20.75,12.5 20.5,12.92 20.16,13.19L17.89,14.5L15.39,12L17.89,9.5L20.16,10.81M6.05,2.66L16.81,8.88L14.54,11.15L6.05,2.66Z" />
            </svg>
          </div>
        </div>
      ),
    },
    {
      number: '02',
      title: 'Créez une room',
      description: 'Un seul tap pour créer votre salon privé. Un code unique est généré automatiquement.',
      visual: (
        <div className="mt-4 inline-flex items-center gap-2 px-3 py-2 bg-navy-dark rounded-lg border border-gold/20">
          <span className="text-gold font-mono font-bold tracking-wider">WKv01bOZ</span>
          <svg className="w-4 h-4 text-cream/40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path strokeLinecap="round" strokeLinejoin="round" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
          </svg>
        </div>
      ),
    },
    {
      number: '03',
      title: 'Partagez le lien',
      description: 'Envoyez le lien à votre ami via WhatsApp, Telegram, ou n\'importe quelle app de messagerie.',
      visual: (
        <div className="mt-4 flex gap-2">
          {/* WhatsApp */}
          <div className="w-10 h-10 rounded-full bg-[#25D366]/20 flex items-center justify-center">
            <svg className="w-5 h-5 text-[#25D366]" viewBox="0 0 24 24" fill="currentColor">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
            </svg>
          </div>
          {/* Telegram */}
          <div className="w-10 h-10 rounded-full bg-[#0088cc]/20 flex items-center justify-center">
            <svg className="w-5 h-5 text-[#0088cc]" viewBox="0 0 24 24" fill="currentColor">
              <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z" />
            </svg>
          </div>
          {/* SMS */}
          <div className="w-10 h-10 rounded-full bg-cream/10 flex items-center justify-center">
            <svg className="w-5 h-5 text-cream/60" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path strokeLinecap="round" strokeLinejoin="round" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
            </svg>
          </div>
        </div>
      ),
    },
    {
      number: '04',
      title: 'Jouez !',
      description: 'Votre ami clique sur le lien et rejoint instantanément. La partie peut commencer.',
      visual: (
        <div className="mt-4 flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-gold to-gold-dark flex items-center justify-center text-ink font-bold text-sm">
            VS
          </div>
          <div className="flex -space-x-2">
            <div className="w-8 h-8 rounded-full bg-crimson/30 border-2 border-navy-light" />
            <div className="w-8 h-8 rounded-full bg-gold/30 border-2 border-navy-light" />
          </div>
        </div>
      ),
    },
  ]

  return (
    <section id="how-it-works" className="py-24 px-4 relative overflow-hidden bg-navy-dark/30">
      <div className="max-w-5xl mx-auto">
        {/* Section header */}
        <div className="text-center mb-16">
          <h2 className="font-cinzel text-3xl md:text-4xl font-bold text-cream mb-4">
            Prêt en 4 étapes
          </h2>
          <p className="font-crimson-pro text-lg text-cream/60 max-w-xl mx-auto">
            De l'installation à votre première partie, moins de 2 minutes suffisent.
          </p>
        </div>

        {/* Steps */}
        <div className="relative">
          {/* Connection line */}
          <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-gold/50 via-gold/20 to-transparent hidden md:block" />

          <div className="space-y-12 md:space-y-0">
            {steps.map((step, index) => (
              <div
                key={index}
                className={`relative md:grid md:grid-cols-2 md:gap-12 md:py-12 ${
                  index % 2 === 0 ? '' : 'md:direction-rtl'
                }`}
              >
                {/* Content */}
                <div className={`${index % 2 === 0 ? 'md:text-right md:pr-12' : 'md:text-left md:pl-12 md:col-start-2'}`}>
                  <div className={`inline-block ${index % 2 === 0 ? '' : ''}`}>
                    {/* Step number */}
                    <span className="font-cinzel text-5xl font-bold text-gold/20">
                      {step.number}
                    </span>
                    
                    {/* Title */}
                    <h3 className="font-cinzel text-2xl font-bold text-cream mt-2 mb-3">
                      {step.title}
                    </h3>
                    
                    {/* Description */}
                    <p className="font-crimson-pro text-cream/70 leading-relaxed max-w-sm">
                      {step.description}
                    </p>

                    {/* Visual element */}
                    {step.visual}
                  </div>
                </div>

                {/* Center dot (desktop) */}
                <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 hidden md:block">
                  <div className="w-4 h-4 rounded-full bg-gold border-4 border-navy" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}