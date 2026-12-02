import React, { useState } from 'react';
import { Calculator, ArrowRight, Info } from 'lucide-react';
import { RoadRateItem } from '../types';

interface RatesSectionProps {
  onSelectRouteForQuote: (routeData: { service: string; route: string; estimate: string }) => void;
}

export const RatesSection: React.FC<RatesSectionProps> = ({ onSelectRouteForQuote }) => {
  const [customDistanceKm, setCustomDistanceKm] = useState<number>(650);
  const [customModality, setCustomModality] = useState<'peninsular' | 'internacional'>('peninsular');

  const referenceRates: RoadRateItem[] = [
    {
      id: 'r1',
      serviceType: 'Cisterna ADR Nacional (Fins a 24t / 30.000L)',
      route: 'Tarragona ➔ Madrid',
      distance: '~550 km',
      distanceKm: 550,
      priceRange: 'des de 1.150 € - 1.450 €',
      minPrice: 1150,
      maxPrice: 1450,
      transitHours: 'Lliurament directe 24h',
    },
    {
      id: 'r2',
      serviceType: 'Cisterna ADR Calorifugada Nacional',
      route: 'Barcelona ➔ Huelva / Sevilla',
      distance: '~1.050 km',
      distanceKm: 1050,
      priceRange: 'des de 1.980 € - 2.350 €',
      minPrice: 1980,
      maxPrice: 2350,
      transitHours: '24h - 36h',
    },
    {
      id: 'r3',
      serviceType: 'Cisterna ADR Internacional (Classe 3 / 8)',
      route: 'Tarragona ➔ Lió (Corredor Químic)',
      distance: '~720 km',
      distanceKm: 720,
      priceRange: 'des de 1.550 € - 1.920 €',
      minPrice: 1550,
      maxPrice: 1920,
      transitHours: '24h - 36h',
    },
    {
      id: 'r4',
      serviceType: 'Cisterna ADR Internacional Multicompartiment',
      route: 'Barcelona ➔ Frankfurt / Anvers',
      distance: '~1.350 km',
      distanceKm: 1350,
      priceRange: 'des de 2.750 € - 3.300 €',
      minPrice: 2750,
      maxPrice: 3300,
      transitHours: '48h (Doble xofer ADR)',
    },
  ];

  // Dynamic km calculator for ADR Tankers
  const calculateEstimate = () => {
    if (customModality === 'peninsular') {
      const min = Math.round(customDistanceKm * 1.85);
      const max = Math.round(customDistanceKm * 2.35);
      return { min, max, ratePerKm: '1,85 € - 2,35 € / km' };
    } else {
      const min = Math.round(customDistanceKm * 2.10);
      const max = Math.round(customDistanceKm * 2.65);
      return { min, max, ratePerKm: '2,10 € - 2,65 € / km' };
    }
  };

  const dynamicCalc = calculateEstimate();

  const handleApplyReferenceRoute = (rate: RoadRateItem) => {
    onSelectRouteForQuote({
      service: rate.serviceType,
      route: rate.route,
      estimate: `${rate.priceRange} (${rate.distance})`,
    });
  };

  const handleApplyCustomCalc = () => {
    onSelectRouteForQuote({
      service:
        customModality === 'peninsular'
          ? 'Transport Nacional ADR en Cisterna'
          : 'Transport Internacional ADR en Cisterna',
      route: `Ruta ADR personalitzada de ~${customDistanceKm} km`,
      estimate: `Aprox. ${dynamicCalc.min} € - ${dynamicCalc.max} € (Sense IVA)`,
    });
  };

  return (
    <section id="tarifes" className="py-20 md:py-28 bg-white border-t border-zinc-200 text-zinc-900 scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mb-12">
          <div className="text-xs sm:text-sm font-bold tracking-wide text-zinc-600 uppercase mb-2">
            Transparència Operativa ADR
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-zinc-950 tracking-tight">
            Tarifes Orientatives de Transport ADR en Cisterna
          </h2>

          <div className="mt-4 p-4 rounded-xl bg-zinc-100 border border-zinc-300 text-xs sm:text-sm text-zinc-800 flex items-start gap-3 shadow-sm">
            <Info className="w-5 h-5 text-zinc-700 shrink-0 mt-0.5" />
            <p>
              <strong>Nota informativa:</strong> Aquestes tarifes són estimatives i poden variar segons el codi ONU
              de la matèria, la classe ADR, el cost del rentat interior EFTCO, el tipus de cisterna (L4BH / L4BN / calorifugada) i la disponibilitat de retorns.
            </p>
          </div>
        </div>

        {/* Table */}
        <div className="bg-white border border-zinc-300 rounded-2xl overflow-hidden shadow-xl mb-12">
          <div className="p-6 bg-zinc-100 border-b border-zinc-300 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h3 className="text-lg font-black text-zinc-950">
                Taula de Tarifes de Referència per Ruta ADR
              </h3>
              <p className="text-xs text-zinc-600 mt-1">
                Corredors petroquímics i industrials habituals des de Catalunya cap a Espanya i Europa
              </p>
            </div>
            <div className="text-xs font-mono font-bold text-zinc-900 bg-white border border-zinc-300 px-3 py-1.5 rounded-lg self-start sm:self-auto">
              ACTUALITZAT: SETMANA EN CURS
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-zinc-50 text-xs uppercase font-mono font-bold text-zinc-700 border-b border-zinc-200">
                <tr>
                  <th scope="col" className="px-6 py-4">Modalitat Cisterna ADR</th>
                  <th scope="col" className="px-6 py-4">Ruta de Mostra</th>
                  <th scope="col" className="px-6 py-4">Distància Aprox.</th>
                  <th scope="col" className="px-6 py-4">Preu Orientatiu (Sense IVA)</th>
                  <th scope="col" className="px-6 py-4 text-right">Acció</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-200">
                {referenceRates.map((rate) => (
                  <tr key={rate.id} className="hover:bg-zinc-50 transition-colors group">
                    <td className="px-6 py-4 font-bold text-zinc-950 whitespace-nowrap">
                      {rate.serviceType}
                    </td>
                    <td className="px-6 py-4 text-zinc-700 font-semibold">{rate.route}</td>
                    <td className="px-6 py-4 text-zinc-600 font-mono tabular-nums">{rate.distance}</td>
                    <td className="px-6 py-4">
                      <span className="font-mono font-black text-zinc-950 text-base tabular-nums">
                        {rate.priceRange}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right whitespace-nowrap">
                      <button
                        onClick={() => handleApplyReferenceRoute(rate)}
                        className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-bold text-white bg-zinc-950 hover:bg-zinc-800 active:scale-95 rounded-lg shadow-sm transition-all cursor-pointer"
                      >
                        <span>Sol·licitar ruta</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Cost per Km & Dynamic Calculator */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-7 bg-zinc-100 border border-zinc-300 rounded-2xl p-6 sm:p-8 flex flex-col justify-between space-y-6 shadow-md">
            <div>
              <div className="text-xs uppercase font-mono tracking-wider text-zinc-700 font-bold mb-2">
                Estimació de Cost per Quilòmetre ADR
              </div>
              <h3 className="text-xl font-black text-zinc-950 tracking-tight mb-4">
                Bàrem Estàndard per a Cisternes Químiques
              </h3>
              <p className="text-sm text-zinc-700 leading-relaxed mb-6">
                El preu per quilòmetre inclou xòfer amb certificació ADR Cisternes, equipament de descàrrega
                en seguretat i seguiment continu. Els rentats EFTCO es pressuposten segons l'últim producte transportat.
              </p>

              <div className="space-y-4">
                <div className="p-4 bg-white border border-zinc-300 rounded-xl flex items-start justify-between gap-4 shadow-sm hover:border-zinc-900 transition-colors">
                  <div>
                    <h4 className="font-bold text-zinc-950 text-sm sm:text-base mb-1">
                      Transport Nacional ADR en Cisterna
                    </h4>
                    <p className="text-xs text-zinc-600">
                      Entre 1,85 € / km i 2,35 € / km segons classe ADR, calefacció i equip de bombament.
                    </p>
                  </div>
                  <div className="text-right shrink-0">
                    <span className="font-mono font-black text-lg text-zinc-950">1,85 - 2,35 €</span>
                    <span className="text-[11px] text-zinc-500 block font-mono">per km</span>
                  </div>
                </div>

                <div className="p-4 bg-white border border-zinc-300 rounded-xl flex items-start justify-between gap-4 shadow-sm hover:border-zinc-900 transition-colors">
                  <div>
                    <h4 className="font-bold text-zinc-950 text-sm sm:text-base mb-1">
                      Transport Internacional Europeu ADR
                    </h4>
                    <p className="text-xs text-zinc-600">
                      Entre 2,10 € / km i 2,65 € / km incloent peatges, gestió de túnels ADR i carta CMR.
                    </p>
                  </div>
                  <div className="text-right shrink-0">
                    <span className="font-mono font-black text-lg text-zinc-950">2,10 - 2,65 €</span>
                    <span className="text-[11px] text-zinc-500 block font-mono">per km</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-zinc-300 text-xs text-zinc-700">
              ✓ Cobertura d'assegurança específica de responsabilitat mediambiental i mercaderies ADR.
            </div>
          </div>

          {/* Right: Interactive Km Calculator Widget (Dark Graphite Card) */}
          <div className="lg:col-span-5 bg-zinc-950 text-white border border-zinc-800 rounded-2xl p-6 sm:p-8 flex flex-col justify-between shadow-2xl">
            <div>
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs uppercase font-mono tracking-wider text-zinc-200 font-bold flex items-center gap-1.5">
                  <Calculator className="w-4 h-4" />
                  Calculadora Ràpida per Distància ADR
                </span>
                <span className="text-xs text-zinc-400 font-mono">ESTIMADOR</span>
              </div>

              <h4 className="text-lg font-bold text-white mb-4">
                Simula el teu cost orientatiu en cisterna
              </h4>

              <div className="grid grid-cols-2 gap-2 p-1 bg-zinc-900 rounded-lg mb-5 border border-zinc-800">
                <button
                  type="button"
                  onClick={() => setCustomModality('peninsular')}
                  className={`py-2 text-xs font-bold rounded-md transition-all cursor-pointer ${
                    customModality === 'peninsular'
                      ? 'bg-white text-zinc-950 shadow-sm'
                      : 'text-zinc-400 hover:text-white'
                  }`}
                >
                  Nacional (~1,85-2,35€)
                </button>
                <button
                  type="button"
                  onClick={() => setCustomModality('internacional')}
                  className={`py-2 text-xs font-bold rounded-md transition-all cursor-pointer ${
                    customModality === 'internacional'
                      ? 'bg-white text-zinc-950 shadow-sm'
                      : 'text-zinc-400 hover:text-white'
                  }`}
                >
                  Internacional (~2,10-2,65€)
                </button>
              </div>

              <div className="mb-6 space-y-2">
                <div className="flex justify-between items-center text-xs">
                  <span className="text-zinc-400">Distància estimada de la ruta:</span>
                  <span className="font-mono font-bold text-white text-base">{customDistanceKm} km</span>
                </div>
                <input
                  type="range"
                  min="100"
                  max="2500"
                  step="50"
                  value={customDistanceKm}
                  onChange={(e) => setCustomDistanceKm(Number(e.target.value))}
                  className="w-full accent-zinc-200 cursor-pointer"
                />
                <div className="flex justify-between text-[11px] text-zinc-500 font-mono">
                  <span>100 km (Curta)</span>
                  <span>1.000 km (Europa)</span>
                  <span>2.500 km (Llarga)</span>
                </div>
              </div>

              <div className="p-4 rounded-xl bg-zinc-900 border border-zinc-800 space-y-2 mb-6">
                <div className="text-xs text-zinc-400 flex justify-between">
                  <span>Preu aproximat estimat:</span>
                  <span className="text-zinc-400">{dynamicCalc.ratePerKm}</span>
                </div>
                <div className="text-2xl font-black text-steel-gradient font-mono">
                  {dynamicCalc.min} € - {dynamicCalc.max} €
                </div>
                <div className="text-[11px] text-zinc-400 italic">
                  * Preus orientatius sense IVA ni taxa de rentat EFTCO.
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={handleApplyCustomCalc}
              className="w-full py-3 px-4 text-xs sm:text-sm font-bold text-zinc-950 bg-gradient-to-r from-white via-zinc-100 to-zinc-300 hover:brightness-95 active:scale-[0.99] rounded-lg transition-all cursor-pointer flex items-center justify-center gap-2 shadow-lg"
            >
              <span>Demanar Pressupost ADR</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
