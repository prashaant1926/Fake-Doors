export default function Home() {
  return (
    <div className="min-h-screen bg-brand-dark relative overflow-hidden">
      {/* Grainy texture overlay */}
      <div className="absolute inset-0 opacity-[0.15] pointer-events-none bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIzMDAiIGhlaWdodD0iMzAwIj48ZmlsdGVyIGlkPSJhIiB4PSIwIiB5PSIwIj48ZmVUdXJidWxlbmNlIGJhc2VGcmVxdWVuY3k9Ii43NSIgc3RpdGNoVGlsZXM9InN0aXRjaCIgdHlwZT0iZnJhY3RhbE5vaXNlIi8+PGZlQ29sb3JNYXRyaXggdHlwZT0ic2F0dXJhdGUiIHZhbHVlcz0iMCIvPjwvZmlsdGVyPjxwYXRoIGQ9Ik0wIDBoMzAwdjMwMEgweiIgZmlsdGVyPSJ1cmwoI2EpIiBvcGFjaXR5PSIuMDUiLz48L3N2Zz4=')]" />

      {/* Navigation */}
      <nav className="relative z-10 flex items-center justify-between px-8 py-6 md:px-16">
        <div className="text-brand-cream font-serif text-sm tracking-[0.2em] uppercase">Hammarskjöld</div>
        <button className="text-brand-cream text-sm tracking-wider hover:opacity-70 transition-opacity">Menu</button>
      </nav>

      {/* Hero Section */}
      <main className="relative z-10 flex flex-col items-center justify-center min-h-[calc(100vh-88px)] px-8 text-center">
        <div className="max-w-5xl mx-auto space-y-8">
          {/* Main Brand Name */}
          <h1 className="font-serif text-brand-cream text-[clamp(3rem,12vw,10rem)] leading-[0.9] tracking-tight text-balance">
            Hammarskjöld
          </h1>

          {/* Tagline */}
          <p className="font-sans text-brand-cream/80 text-[clamp(1rem,2.5vw,1.5rem)] tracking-[0.15em] uppercase font-light">
            AI Agent for Fashion
          </p>

          {/* Description */}
          <p className="font-sans text-brand-cream/60 text-base md:text-lg max-w-2xl mx-auto leading-relaxed mt-12">
            Redefining luxury through artificial intelligence. Experience the future of personalized fashion curation.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-16">
            <button className="bg-brand-cream text-brand-dark px-8 py-4 text-sm tracking-wider uppercase hover:bg-brand-cream/90 transition-colors font-medium">
              Explore Collection
            </button>
            <button className="border border-brand-cream/30 text-brand-cream px-8 py-4 text-sm tracking-wider uppercase hover:border-brand-cream/60 transition-colors">
              Learn More
            </button>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-bounce">
          <span className="text-brand-cream/40 text-xs tracking-widest uppercase">Scroll</span>
          <div className="w-[1px] h-12 bg-gradient-to-b from-brand-cream/40 to-transparent" />
        </div>
      </main>
    </div>
  )
}
