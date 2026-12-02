'use client';

import React, { useState } from 'react';
import {
  Search,
  MapPin,
  Navigation,
  CalendarClock,
  LocateFixed,
  AlertCircle,
  PackageCheck,
  Truck,
  Warehouse,
  ArrowLeft,
  ShieldCheck,
} from 'lucide-react';

const SHEETDB_API_URL = 'https://sheetdb.io/api/v1/b2hjno7oxob1c';

interface SheetDBShipmentRow {
  tracking_code?: string;
  codi?: string;
  origin?: string;
  origen?: string;
  Origen?: string;
  destination?: string;
  desti?: string;
  Desti?: string;
  'Destí'?: string;
  eta?: string;
  ETA?: string;
  data_prevista?: string;
  'Data prevista'?: string;
  current_location?: string;
  ubicacio_actual?: string;
  'Ubicació actual'?: string;
  location?: string;
  status?: string;
  estat?: string;
  Estat?: string;
  [key: string]: string | undefined;
}

interface NormalizedShipment {
  trackingCode: string;
  origin: string;
  destination: string;
  eta: string;
  currentLocation: string;
  status: string;
}

interface TrackingPageProps {
  onBack?: () => void;
}

function normalizeRow(row: SheetDBShipmentRow, searchedCode: string): NormalizedShipment {
  return {
    trackingCode: row.tracking_code || row.codi || searchedCode,
    origin: row.origin || row.origen || row.Origen || 'No especificat',
    destination:
      row.destination || row.desti || row['Destí'] || row.Desti || 'No especificat',
    eta:
      row.eta ||
      row.ETA ||
      row.data_prevista ||
      row['Data prevista'] ||
      'Pendent de confirmació',
    currentLocation:
      row.current_location ||
      row.ubicacio_actual ||
      row['Ubicació actual'] ||
      row.location ||
      'En verificació telemàtica',
    status: (row.status || row.estat || row.Estat || 'En magatzem').trim(),
  };
}

function getTimelineConfig(rawStatus: string) {
  const normalized = rawStatus
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .trim();

  if (normalized === 'lliurat') {
    return {
      label: 'Lliurat',
      percentage: 100,
      barColorClass: 'bg-emerald-500',
      badgeClass: 'bg-emerald-50 text-emerald-800 border-emerald-200',
      dotColorClass: 'bg-emerald-500',
      stepIndex: 2,
    };
  }

  if (normalized === 'en transit') {
    return {
      label: 'En trànsit',
      percentage: 50,
      barColorClass: 'bg-blue-600',
      badgeClass: 'bg-blue-50 text-blue-800 border-blue-200',
      dotColorClass: 'bg-blue-600',
      stepIndex: 1,
    };
  }

  return {
    label: rawStatus || 'En magatzem',
    percentage: 10,
    barColorClass: 'bg-zinc-700',
    badgeClass: 'bg-zinc-100 text-zinc-800 border-zinc-300',
    dotColorClass: 'bg-zinc-700',
    stepIndex: 0,
  };
}

export default function TrackingPage({ onBack }: TrackingPageProps) {
  const [trackingInput, setTrackingInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [shipment, setShipment] = useState<NormalizedShipment | null>(null);

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    const cleanedCode = trackingInput.trim();

    if (!cleanedCode) {
      setShipment(null);
      setErrorMessage('Introdueix un codi de seguiment per consultar-ne l’estat.');
      return;
    }

    setIsLoading(true);
    setErrorMessage(null);
    setShipment(null);

    try {
      const response = await fetch(
        `${SHEETDB_API_URL}/search?tracking_code=${encodeURIComponent(cleanedCode)}`
      );

      if (!response.ok) {
        throw new Error('Error de connexió amb la base de dades de seguiment.');
      }

      const data: SheetDBShipmentRow[] = await response.json();

      if (!Array.isArray(data) || data.length === 0) {
        setErrorMessage('Codi no trobat');
        return;
      }

      setShipment(normalizeRow(data[0], cleanedCode));
    } catch {
      setErrorMessage(
        "No s'ha pogut consultar el servei de seguiment en aquest moment. Torna-ho a intentar."
      );
    } finally {
      setIsLoading(false);
    }
  };

  const timeline = shipment ? getTimelineConfig(shipment.status) : null;

  return (
    <section className="min-h-[82vh] bg-zinc-950 pt-28 pb-20 md:pt-36 md:pb-28 text-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {onBack && (
          <div className="mb-8">
            <button
              type="button"
              onClick={onBack}
              className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-zinc-400 hover:text-white transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Tornar a l'inici</span>
            </button>
          </div>
        )}

        {/* Search Header */}
        <div className="text-center max-w-2xl mx-auto mb-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-zinc-900 border border-zinc-800 text-xs font-mono uppercase tracking-wider text-zinc-300 mb-4">
            <ShieldCheck className="w-3.5 h-3.5 text-zinc-200" />
            <span>Traçabilitat en Temps Real · Astra Nourweey</span>
          </div>

          <h1 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight text-white">
            Localitza el teu enviament
          </h1>

          <p className="mt-4 text-sm sm:text-base text-zinc-400 leading-relaxed">
            Introdueix el codi de seguiment assignat al teu expedient per comprovar la ubicació actual,
            l'estat de la cisterna i la data prevista d'arribada.
          </p>
        </div>

        {/* Search Bar Card */}
        <form
          onSubmit={handleSearch}
          className="bg-zinc-900/90 border border-zinc-800 rounded-2xl p-3 sm:p-4 shadow-2xl mb-8"
        >
          <div className="flex flex-col sm:flex-row gap-3">
            <div className="relative flex-1">
              <Search className="w-5 h-5 text-zinc-500 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={trackingInput}
                onChange={(e) => setTrackingInput(e.target.value)}
                placeholder="Introdueix el codi de seguiment (ex. ASTRA-001)"
                aria-label="Codi de seguiment"
                className="w-full bg-zinc-950 border border-zinc-700 rounded-xl pl-12 pr-4 py-3.5 text-sm sm:text-base text-white placeholder-zinc-500 font-mono focus:outline-none focus:border-zinc-300 transition-colors"
              />
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="inline-flex items-center justify-center gap-2 px-7 py-3.5 text-sm sm:text-base font-bold text-zinc-950 bg-gradient-to-r from-white via-zinc-100 to-zinc-300 hover:brightness-95 active:scale-[0.99] disabled:opacity-70 rounded-xl shadow-lg transition-all cursor-pointer shrink-0"
            >
              {isLoading ? (
                <>
                  <div className="w-4 h-4 border-2 border-zinc-950 border-t-transparent rounded-full animate-spin" />
                  <span>Cercant...</span>
                </>
              ) : (
                <>
                  <span>Cercar</span>
                  <Search className="w-4 h-4" />
                </>
              )}
            </button>
          </div>
        </form>

        {/* Error Alert */}
        {errorMessage && (
          <div
            role="alert"
            className="bg-red-950/70 border border-red-500/60 text-red-200 rounded-2xl px-6 py-4 flex items-center gap-3 shadow-lg"
          >
            <AlertCircle className="w-5 h-5 text-red-400 shrink-0" />
            <span className="text-sm sm:text-base font-bold">{errorMessage}</span>
          </div>
        )}

        {/* Shipment Result Card */}
        {shipment && timeline && (
          <div className="bg-white text-zinc-950 border border-zinc-200 rounded-2xl overflow-hidden shadow-2xl">
            {/* Top Summary Header */}
            <div className="px-6 sm:px-8 py-6 bg-zinc-50 border-b border-zinc-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <div className="text-xs font-mono uppercase tracking-wider text-zinc-500 font-semibold">
                  Codi de Seguiment
                </div>
                <div className="text-xl sm:text-2xl font-black font-mono text-zinc-950 mt-0.5">
                  {shipment.trackingCode}
                </div>
              </div>

              <div
                className={`inline-flex items-center gap-2 px-4 py-1.5 rounded-full border text-xs sm:text-sm font-bold self-start sm:self-auto ${timeline.badgeClass}`}
              >
                <span className={`w-2.5 h-2.5 rounded-full ${timeline.dotColorClass}`} />
                <span>{timeline.label}</span>
              </div>
            </div>

            {/* Visual Progress Timeline */}
            <div className="px-6 sm:px-8 py-7 border-b border-zinc-200 bg-white">
              <div className="flex items-center justify-between text-xs font-semibold text-zinc-600 mb-3">
                <span className="uppercase font-mono tracking-wider text-zinc-500">
                  Progrés de l'Enviament
                </span>
                <span className="font-mono font-bold text-zinc-950">{timeline.percentage}%</span>
              </div>

              {/* Progress Bar Track */}
              <div className="w-full h-3.5 bg-zinc-200 rounded-full overflow-hidden">
                <div
                  className={`h-full rounded-full transition-all duration-500 ease-out ${timeline.barColorClass}`}
                  style={{ width: `${timeline.percentage}%` }}
                  role="progressbar"
                  aria-valuenow={timeline.percentage}
                  aria-valuemin={0}
                  aria-valuemax={100}
                />
              </div>

              {/* 3-Step Timeline Milestones */}
              <div className="grid grid-cols-3 gap-2 mt-5 text-xs">
                <div className="flex items-center gap-2 text-zinc-800">
                  <div
                    className={`w-7 h-7 rounded-lg flex items-center justify-center shrink-0 border ${
                      timeline.stepIndex >= 0
                        ? 'bg-zinc-900 text-white border-zinc-900'
                        : 'bg-zinc-100 text-zinc-400 border-zinc-200'
                    }`}
                  >
                    <Warehouse className="w-3.5 h-3.5" />
                  </div>
                  <div>
                    <div className="font-bold leading-tight">En magatzem</div>
                    <div className="text-[11px] text-zinc-500 font-mono">10%</div>
                  </div>
                </div>

                <div className="flex items-center justify-center gap-2 text-zinc-800">
                  <div
                    className={`w-7 h-7 rounded-lg flex items-center justify-center shrink-0 border ${
                      timeline.stepIndex === 1
                        ? 'bg-blue-600 text-white border-blue-600'
                        : timeline.stepIndex > 1
                          ? 'bg-emerald-500 text-white border-emerald-500'
                          : 'bg-zinc-100 text-zinc-400 border-zinc-200'
                    }`}
                  >
                    <Truck className="w-3.5 h-3.5" />
                  </div>
                  <div>
                    <div
                      className={`font-bold leading-tight ${
                        timeline.stepIndex >= 1 ? 'text-zinc-950' : 'text-zinc-400'
                      }`}
                    >
                      En trànsit
                    </div>
                    <div className="text-[11px] text-zinc-500 font-mono">50%</div>
                  </div>
                </div>

                <div className="flex items-center justify-end gap-2 text-zinc-800">
                  <div
                    className={`w-7 h-7 rounded-lg flex items-center justify-center shrink-0 border ${
                      timeline.stepIndex === 2
                        ? 'bg-emerald-500 text-white border-emerald-500'
                        : 'bg-zinc-100 text-zinc-400 border-zinc-200'
                    }`}
                  >
                    <PackageCheck className="w-3.5 h-3.5" />
                  </div>
                  <div>
                    <div
                      className={`font-bold leading-tight ${
                        timeline.stepIndex === 2 ? 'text-zinc-950' : 'text-zinc-400'
                      }`}
                    >
                      Lliurat
                    </div>
                    <div className="text-[11px] text-zinc-500 font-mono">100%</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Shipment Details Grid */}
            <div className="p-6 sm:p-8 grid grid-cols-1 sm:grid-cols-2 gap-5 bg-white">
              <div className="p-4 rounded-xl bg-zinc-50 border border-zinc-200 flex items-start gap-3.5">
                <div className="p-2.5 rounded-lg bg-zinc-900 text-white shrink-0">
                  <MapPin className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-xs font-mono uppercase tracking-wider text-zinc-500 font-semibold">
                    Origen
                  </div>
                  <div className="text-base font-bold text-zinc-950 mt-0.5">
                    {shipment.origin}
                  </div>
                </div>
              </div>

              <div className="p-4 rounded-xl bg-zinc-50 border border-zinc-200 flex items-start gap-3.5">
                <div className="p-2.5 rounded-lg bg-zinc-900 text-white shrink-0">
                  <Navigation className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-xs font-mono uppercase tracking-wider text-zinc-500 font-semibold">
                    Destí
                  </div>
                  <div className="text-base font-bold text-zinc-950 mt-0.5">
                    {shipment.destination}
                  </div>
                </div>
              </div>

              <div className="p-4 rounded-xl bg-zinc-50 border border-zinc-200 flex items-start gap-3.5">
                <div className="p-2.5 rounded-lg bg-zinc-900 text-white shrink-0">
                  <CalendarClock className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-xs font-mono uppercase tracking-wider text-zinc-500 font-semibold">
                    Data prevista (ETA)
                  </div>
                  <div className="text-base font-bold text-zinc-950 font-mono mt-0.5">
                    {shipment.eta}
                  </div>
                </div>
              </div>

              <div className="p-4 rounded-xl bg-zinc-50 border border-zinc-200 flex items-start gap-3.5">
                <div className="p-2.5 rounded-lg bg-zinc-900 text-white shrink-0">
                  <LocateFixed className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-xs font-mono uppercase tracking-wider text-zinc-500 font-semibold">
                    Ubicació actual
                  </div>
                  <div className="text-base font-bold text-zinc-950 mt-0.5">
                    {shipment.currentLocation}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
