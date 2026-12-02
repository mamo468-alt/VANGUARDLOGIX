import React, { useState, useEffect } from 'react';
import { X, Calculator, ArrowRight } from 'lucide-react';

interface QuoteSimulatorModalProps {
  isOpen: boolean;
  onClose: () => void;
  preselectedService?: string;
  onTransferToContact: (data: { service: string; route: string; estimate: string; details: string }) => void;
}

export const QuoteSimulatorModal: React.FC<QuoteSimulatorModalProps> = ({
  isOpen,
  onClose,
  preselectedService,
  onTransferToContact,
}) => {
  const [serviceType, setServiceType] = useState<string>(
    preselectedService || 'Transport Nacional ADR en Cisterna'
  );
  const [origin, setOrigin] = useState<string>('Tarragona');
  const [destination, setDestination] = useState<string>('Madrid');
  const [tankerType, setTankerType] = useState<string>('Cisterna L4BH Acer Inox AISI 316L (Monocuba)');
  const [adrCargo, setAdrCargo] = useState<string>('28.000 L · Classe 3 / ONU 1263');
  const [hasDoubleDriver, setHasDoubleDriver] = useState<boolean>(false);

  useEffect(() => {
    if (preselectedService) {
      if (preselectedService.toLowerCase().includes('internacional')) {
        setServiceType('Transport Internacional ADR en Cisterna');
        setDestination('Lió, França');
      } else {
        setServiceType('Transport Nacional ADR en Cisterna');
        setDestination('Madrid');
      }
    }
  }, [preselectedService]);

  if (!isOpen) return null;

  const getEstimation = () => {
    const isInternational =
      serviceType.includes('Internacional') ||
      destination.includes('França') ||
      destination.includes('Lió') ||
      destination.includes('París') ||
      destination.includes('Frankfurt') ||
      destination.includes('Anvers') ||
      destination.includes('Europa');

    const isHeatedOrPressurized =
      tankerType.includes('Calorifugada') || tankerType.includes('Pressuritzada');

    if (isInternational) {
      return {
        transit: hasDoubleDriver ? '24h - 36h (Doble xofer ADR)' : '48h - 60h segons restriccions de túnels',
        rateRange: isHeatedOrPressurized ? '1.850 € - 2.650 € (Sense IVA)' : '1.550 € - 2.250 € (Sense IVA)',
        spec: 'Inclou peatges internacionals, planificació de túnels ADR, carta CMR/ADR i control telemètric GPS.',
      };
    }

    return {
      transit: hasDoubleDriver ? 'Lliurament urgent < 18h' : '24h - 36h peninsular directe',
      rateRange: isHeatedOrPressurized ? '1.300 € - 1.750 € (Sense IVA)' : '1.150 € - 1.480 € (Sense IVA)',
      spec: 'Cisterna dedicada en règim ADR sense transbords; certificat de rentat EFTCO i equips de descàrrega inclosos.',
    };
  };

  const est = getEstimation();

  const handleTransfer = () => {
    const summaryDetails = `Detalls de Cotització Cisterna ADR:
- Modalitat: ${serviceType}
- Itinerari: ${origin} ➔ ${destination}
- Tipus de Cisterna: ${tankerType}
- Matèria ADR / Volum: ${adrCargo}
- Doble Tripulació ADR: ${hasDoubleDriver ? 'Sí (Trànsit Non-Stop)' : 'No'}
- Estimació Orientativa: ${est.rateRange}`;

    onTransferToContact({
      service: serviceType,
      route: `${origin} ➔ ${destination}`,
      estimate: est.rateRange,
      details: summaryDetails,
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-sm overflow-y-auto">
      <div className="relative w-full max-w-2xl bg-zinc-950 border border-zinc-800 rounded-2xl shadow-2xl overflow-hidden my-8 text-white">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 bg-black border-b border-zinc-800">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-gradient-to-br from-white via-zinc-200 to-zinc-400 text-zinc-950">
              <Calculator className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base sm:text-lg font-bold text-white">
                Astra Nourweey · Simulador de Cisternes ADR
              </h3>
              <p className="text-xs text-zinc-400">
                Configura la ruta nacional o internacional i les especificacions de la cisterna química
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-zinc-400 hover:text-white rounded-lg hover:bg-zinc-900 transition-colors cursor-pointer"
            aria-label="Tancar modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="p-6 space-y-5">
          {/* Service */}
          <div>
            <label className="block text-xs font-semibold text-zinc-300 uppercase tracking-wider mb-2">
              Modalitat de Transport ADR en Cisterna
            </label>
            <select
              value={serviceType}
              onChange={(e) => setServiceType(e.target.value)}
              className="w-full bg-zinc-900 border border-zinc-700 rounded-lg px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-zinc-300"
            >
              <option value="Transport Nacional ADR en Cisterna">
                Transport Nacional ADR en Cisterna (Península)
              </option>
              <option value="Transport Internacional ADR en Cisterna">
                Transport Internacional ADR en Cisterna (Europa · CMR/ADR)
              </option>
            </select>
          </div>

          {/* Origen & Destinació */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-zinc-300 uppercase tracking-wider mb-1.5">
                Planta d'Origen
              </label>
              <input
                type="text"
                value={origin}
                onChange={(e) => setOrigin(e.target.value)}
                placeholder="ex. Tarragona"
                className="w-full bg-zinc-900 border border-zinc-700 rounded-lg px-3.5 py-2 text-sm text-white focus:outline-none focus:border-zinc-300"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-zinc-300 uppercase tracking-wider mb-1.5">
                Planta de Destí
              </label>
              <input
                type="text"
                value={destination}
                onChange={(e) => setDestination(e.target.value)}
                placeholder="ex. Madrid / Lió, França"
                className="w-full bg-zinc-900 border border-zinc-700 rounded-lg px-3.5 py-2 text-sm text-white focus:outline-none focus:border-zinc-300"
              />
            </div>
          </div>

          {/* Tipus de Cisterna & Matèria ADR */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-zinc-300 uppercase tracking-wider mb-1.5">
                Especificació de Cisterna
              </label>
              <select
                value={tankerType}
                onChange={(e) => setTankerType(e.target.value)}
                className="w-full bg-zinc-900 border border-zinc-700 rounded-lg px-3.5 py-2 text-sm text-white focus:outline-none focus:border-zinc-300"
              >
                <option value="Cisterna L4BH Acer Inox AISI 316L (Monocuba)">
                  Cisterna L4BH Acer Inox 316L (Monocuba)
                </option>
                <option value="Cisterna Calorifugada / Calefactada">
                  Cisterna Calorifugada / Calefactada (Vapor)
                </option>
                <option value="Cisterna Multicompartiment (3-4 cubes)">
                  Cisterna Multicompartiment (3-4 cubes)
                </option>
                <option value="Cisterna Pressuritzada ADR L4BN">
                  Cisterna Pressuritzada ADR L4BN
                </option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-zinc-300 uppercase tracking-wider mb-1.5">
                Classe ADR, ONU i Litres
              </label>
              <input
                type="text"
                value={adrCargo}
                onChange={(e) => setAdrCargo(e.target.value)}
                placeholder="ex. 28.000 L · Classe 3 / ONU 1263"
                className="w-full bg-zinc-900 border border-zinc-700 rounded-lg px-3.5 py-2 text-sm text-white focus:outline-none focus:border-zinc-300"
              />
            </div>
          </div>

          {/* Double Driver Toggle */}
          <div className="flex items-center gap-3 pt-1">
            <input
              type="checkbox"
              id="modalDoubleDriver"
              checked={hasDoubleDriver}
              onChange={(e) => setHasDoubleDriver(e.target.checked)}
              className="w-4 h-4 rounded accent-zinc-200 bg-zinc-900 border-zinc-700 cursor-pointer"
            />
            <label htmlFor="modalDoubleDriver" className="text-xs sm:text-sm text-zinc-300 cursor-pointer">
              Sol·licitar doble tripulació ADR per a trànsit directe non-stop en corredor europeu
            </label>
          </div>

          {/* Estimation Box */}
          <div className="bg-black border border-zinc-800 rounded-xl p-4 sm:p-5 space-y-3">
            <div className="flex items-center justify-between text-xs text-zinc-400 border-b border-zinc-800 pb-2">
              <span className="font-mono text-zinc-200 font-semibold">
                ESTIMACIÓ ORIENTATIVA DE TRÀFIC ADR
              </span>
              <span className="font-mono text-zinc-400">Ruta: {origin} ➔ {destination}</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
              <div>
                <span className="text-xs text-zinc-400 block">Temps de trànsit previst:</span>
                <span className="text-zinc-100 font-semibold font-mono text-base">
                  {est.transit}
                </span>
              </div>
              <div>
                <span className="text-xs text-zinc-400 block">Preu orientatiu de mercat:</span>
                <span className="text-white font-mono font-bold text-base">{est.rateRange}</span>
              </div>
            </div>

            <p className="text-xs text-zinc-400 italic">
              ℹ️ {est.spec}
            </p>
          </div>
        </div>

        {/* Footer */}
        <div className="px-6 py-4 bg-black border-t border-zinc-800 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="text-xs text-zinc-400">
            Validació tècnica DGSA i certificat EFTCO en &lt; 2h.
          </div>
          <div className="flex items-center gap-3 w-full sm:w-auto">
            <button
              type="button"
              onClick={onClose}
              className="w-1/2 sm:w-auto px-4 py-2 text-xs sm:text-sm font-medium text-zinc-400 hover:text-white transition-colors cursor-pointer"
            >
              Cancel·lar
            </button>
            <button
              type="button"
              onClick={handleTransfer}
              className="w-1/2 sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 text-xs sm:text-sm font-bold text-zinc-950 bg-gradient-to-r from-white via-zinc-100 to-zinc-300 hover:brightness-95 active:scale-[0.99] rounded-lg transition-all cursor-pointer"
            >
              <span>Transferir a Cotització</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
