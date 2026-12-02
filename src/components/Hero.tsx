import React from 'react';
import { ArrowRight, ShieldCheck, Truck, Clock } from 'lucide-react';

interface HeroProps {
  onOpenQuote: () => void;
  onScrollToRates: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenQuote, onScrollToRates }) => {
  return (
    <section className="relative pt-28 pb-16 md:pt-36 md:pb-24 overflow-hidden bg-zinc-950 text-white">
      {/* Subtle monochrome industrial grid */}
      <div
        className="absolute inset-0 bg-[radial-gradient(#27272a_1px,transparent_1px)] [background-size:28px_28px] opacity-35 pointer-events-none"
        aria-hidden="true"
      />

      {/* Cool silver ambient glow */}
      <div
        className="absolute top-1/4 right-1/4 w-[32rem] h-[32rem] bg-zinc-400/5 rounded-full blur-3xl pointer-events-none"
        aria-hidden="true"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left Column: Proposition & CTA System */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            {/* Top Label */}
            <div className="inline-flex items-center gap-2 mb-6">
              <span className="text-xs sm:text-sm font-semibold tracking-wider text-zinc-300 uppercase">
                Especialistes en Transport ADR en Cisterna · Nacional i Internacional
              </span>
            </div>

            {/* Main Title */}
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black tracking-tight text-white leading-[1.12] mb-6 text-balance">
              Transport segur de mercaderies{' '}
              <span className="text-steel-gradient">
                ADR en cisterna per Espanya i Europa.
              </span>
            </h1>

            {/* Corporate Subtitle */}
            <p className="text-base sm:text-lg md:text-xl text-zinc-300 font-normal leading-relaxed max-w-2xl mb-8">
              Operem cisternes d'acer inoxidable AISI 316L calorifugades, isotèrmiques i pressuritzades per a líquids
              químics, inflamables i corrosius (Classes ADR 3, 5, 6, 8 i 9) amb cobertura nacional i internacional.
            </p>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 mb-10">
              {/* Primary Action: Demanar Cotització */}
              <button
                type="button"
                onClick={onOpenQuote}
                className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 text-sm md:text-base font-bold text-zinc-950 bg-gradient-to-r from-white via-zinc-100 to-zinc-300 hover:brightness-95 active:scale-[0.99] rounded-lg shadow-xl shadow-black/40 transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-400"
              >
                <span>Demanar Cotització ADR</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              {/* Secondary Action: Consultar Tarifes */}
              <button
                type="button"
                onClick={onScrollToRates}
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 text-sm md:text-base font-medium text-white bg-zinc-900 hover:bg-zinc-800 border border-zinc-700 hover:border-zinc-500 rounded-lg transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-400"
              >
                <span>Consultar Tarifes</span>
              </button>
            </div>

            {/* Trust Badges */}
            <div className="pt-6 border-t border-zinc-800 flex flex-wrap items-center gap-y-3 gap-x-6 text-xs text-zinc-400">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-zinc-200" />
                <span className="text-zinc-300">Conseller de Seguretat ADR (DGSA) & SQAS</span>
              </div>
              <div className="flex items-center gap-2">
                <Truck className="w-4 h-4 text-zinc-200" />
                <span className="text-zinc-300">Cisternes L4BH / L4BN Acer Inox</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-zinc-200" />
                <span className="text-zinc-300">Rentat Certificat EFTCO & Telemetria</span>
              </div>
            </div>
          </div>

          {/* Right Column: Hero ADR Tanker Photography */}
          <div className="lg:col-span-5 relative">
            <div className="relative rounded-2xl overflow-hidden border border-zinc-800 bg-zinc-900 shadow-2xl group">
              <div className="aspect-[16/10] sm:aspect-[4/3] w-full overflow-hidden relative">
                <img
                  src="/src/assets/images/hero_adr_tanker_highway_1796228121243.jpg"
                  alt="Camió cisterna ADR d'acer inoxidable Astra Nourweey Transports en autopista europea"
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
              </div>

              {/* Crisp Light Gray / White Operational Card */}
              <div className="p-5 bg-zinc-100 text-zinc-950 border-t border-zinc-300 shadow-2xl">
                <div className="flex items-center justify-between text-xs text-zinc-600 mb-2">
                  <span className="font-mono uppercase tracking-wider text-zinc-900 font-bold">
                    CORREDOR QUÍMIC ACTIU
                  </span>
                  <span className="font-mono text-zinc-600 font-semibold">ADR · GPS</span>
                </div>
                <div className="flex items-center justify-between py-2 border-b border-zinc-300">
                  <div>
                    <p className="text-xs text-zinc-600 font-medium">Ruta Cisterna Preferent</p>
                    <p className="text-sm font-black text-zinc-950">Polígon Tarragona ➔ Lió / Frankfurt</p>
                  </div>
                  <div className="text-right">
                    <p className="text-xs text-zinc-600 font-medium">Capacitat Càrrega</p>
                    <p className="text-sm font-mono font-black text-zinc-900">32.000 L · L4BH</p>
                  </div>
                </div>
                <div className="mt-3 flex items-center justify-between text-xs">
                  <span className="text-zinc-600 font-medium">Classes 3, 5.1, 6.1, 8 i 9 · Carta ADR</span>
                  <button
                    onClick={onScrollToRates}
                    className="text-xs text-zinc-950 hover:underline font-bold inline-flex items-center gap-1 cursor-pointer"
                  >
                    Veure tarifes ADR
                    <ArrowRight className="w-3 h-3" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 4 Quantitative Proof Metrics (Crisp Gray/White Surface Cards) */}
        <div className="mt-14 pt-10 border-t border-zinc-800 grid grid-cols-2 md:grid-cols-4 gap-6">
          <div className="bg-zinc-100 text-zinc-950 border border-zinc-300 rounded-xl p-5 shadow-lg">
            <div className="text-2xl sm:text-3xl font-black text-zinc-950 tracking-tight font-mono tabular-nums mb-1">
              +180
            </div>
            <p className="text-xs sm:text-sm text-zinc-700 font-medium">
              Cisternes ADR d'acer inoxidable monocuba i multicompartiment
            </p>
          </div>

          <div className="bg-zinc-900 text-white border border-zinc-700 rounded-xl p-5 shadow-lg">
            <div className="text-2xl sm:text-3xl font-black text-zinc-100 tracking-tight font-mono tabular-nums mb-1">
              99.9%
            </div>
            <p className="text-xs sm:text-sm text-zinc-400 font-medium">
              Compliment en seguretat viària, inspeccions i finestres de descàrrega
            </p>
          </div>

          <div className="bg-zinc-100 text-zinc-950 border border-zinc-300 rounded-xl p-5 shadow-lg">
            <div className="text-2xl sm:text-3xl font-black text-zinc-950 tracking-tight font-mono tabular-nums mb-1">
              EFTCO
            </div>
            <p className="text-xs sm:text-sm text-zinc-700 font-medium">
              Certificat de rentat interior homologat abans de cada càrrega
            </p>
          </div>

          <div className="bg-zinc-900 text-white border border-zinc-700 rounded-xl p-5 shadow-lg">
            <div className="text-2xl sm:text-3xl font-black text-zinc-100 tracking-tight font-mono tabular-nums mb-1">
              24/7
            </div>
            <p className="text-xs sm:text-sm text-zinc-400 font-medium">
              Monitoratge de temperatura, pressió i geoposició en temps real
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
