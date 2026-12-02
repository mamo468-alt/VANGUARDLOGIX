import React, { useState, useEffect } from 'react';
import { MapPin, Phone, Mail, Send, CheckCircle2, Clock, AlertCircle, RefreshCw, ShieldCheck } from 'lucide-react';
import { QuoteFormData } from '../types';

interface ContactSectionProps {
  initialData?: {
    service?: string;
    route?: string;
    estimate?: string;
    details?: string;
  } | null;
}

export const ContactSection: React.FC<ContactSectionProps> = ({ initialData }) => {
  const [formData, setFormData] = useState<QuoteFormData>({
    nameOrCompany: '',
    contactEmailOrPhone: '',
    originPoint: '',
    destinationPoint: '',
    cargoDetails: '',
    serviceType: 'Transport Nacional ADR en Cisterna',
  });

  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  const [submitError, setSubmitError] = useState<string>('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submissionSuccess, setSubmissionSuccess] = useState<null | {
    referenceCode: string;
    submittedAt: string;
    data: QuoteFormData;
  }>(null);

  // Prepopulate if transferred from rates table, service card or simulator modal
  useEffect(() => {
    if (initialData) {
      if (initialData.route && initialData.route.includes('➔')) {
        const parts = initialData.route.split('➔').map((s) => s.trim());
        setFormData((prev) => ({
          ...prev,
          originPoint: parts[0] || prev.originPoint,
          destinationPoint: parts[1] || prev.destinationPoint,
          serviceType: initialData.service || prev.serviceType,
          cargoDetails: initialData.details
            ? initialData.details
            : initialData.estimate
              ? `Estimació de referència ADR: ${initialData.estimate}`
              : prev.cargoDetails,
        }));
      } else if (initialData.details) {
        setFormData((prev) => ({
          ...prev,
          cargoDetails: initialData.details || prev.cargoDetails,
          serviceType: initialData.service || prev.serviceType,
        }));
      }
    }
  }, [initialData]);

  const validate = () => {
    const newErrors: { [key: string]: string } = {};

    if (!formData.nameOrCompany.trim()) {
      newErrors.nameOrCompany = "Cal introduir el nom personal o el de l'empresa química/industrial.";
    }

    if (!formData.contactEmailOrPhone.trim()) {
      newErrors.contactEmailOrPhone = 'Cal introduir un correu electrònic o telèfon de contacte.';
    }

    if (!formData.originPoint.trim()) {
      newErrors.originPoint = "Indiqueu el punt de càrrega o planta d'origen (ex. Tarragona).";
    }

    if (!formData.destinationPoint.trim()) {
      newErrors.destinationPoint = 'Indiqueu el punt de descàrrega o destí (ex. Lió, França).';
    }

    if (!formData.cargoDetails.trim()) {
      newErrors.cargoDetails = 'Descriviu la matèria ADR (codi ONU, classe, volum en litres i tipus de cisterna).';
    } else if (formData.cargoDetails.trim().length < 5) {
      newErrors.cargoDetails = 'Detalleu mínimament el producte ADR, volum o requisits de cisterna.';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError('');
    if (!validate()) return;

    setIsSubmitting(true);

    const randomSuffix = Math.floor(1000 + Math.random() * 9000);
    const generatedRef = `ASTRA-ADR-2026-${randomSuffix}`;
    const contactValue = formData.contactEmailOrPhone.trim();
    const isEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contactValue);

    const payload: Record<string, string> = {
      _subject: `Nova sol·licitud ADR (${generatedRef}) · ${formData.originPoint} ➔ ${formData.destinationPoint}`,
      expedient: generatedRef,
      empresa_o_nom: formData.nameOrCompany.trim(),
      contacte: contactValue,
      modalitat_servei: formData.serviceType || 'Transport Nacional ADR en Cisterna',
      planta_origen: formData.originPoint.trim(),
      planta_desti: formData.destinationPoint.trim(),
      detalls_carrega_adr: formData.cargoDetails.trim(),
    };

    if (isEmail) {
      payload.email = contactValue;
    }

    try {
      const response = await fetch('https://formspree.io/f/xgakgdak', {
        method: 'POST',
        headers: {
          Accept: 'application/json',
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        throw new Error("No s'ha pogut completar l'enviament al servidor de cotitzacions.");
      }

      const now = new Date().toLocaleTimeString('ca-ES', {
        hour: '2-digit',
        minute: '2-digit',
      });

      setSubmissionSuccess({
        referenceCode: generatedRef,
        submittedAt: now,
        data: { ...formData },
      });
    } catch {
      setSubmitError(
        "No s'ha pogut enviar la sol·licitud en aquest moment. Torna-ho a provar en uns segons o escriu-nos a trafic@astranourweey.com."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleReset = () => {
    setSubmissionSuccess(null);
    setSubmitError('');
    setFormData({
      nameOrCompany: '',
      contactEmailOrPhone: '',
      originPoint: '',
      destinationPoint: '',
      cargoDetails: '',
      serviceType: 'Transport Nacional ADR en Cisterna',
    });
    setErrors({});
  };

  return (
    <section id="contacte" className="py-20 md:py-28 bg-white border-t border-zinc-200 text-zinc-900 scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mb-14">
          <div className="text-xs sm:text-sm font-bold tracking-wide text-zinc-700 uppercase mb-2 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-zinc-900" />
            Gestió de Tràfic ADR &amp; Cotitzacions
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-zinc-950 tracking-tight leading-tight">
            Demana el teu pressupost de transport ADR en cisterna en menys de 2 hores.
          </h2>
          <p className="mt-4 text-base sm:text-lg text-zinc-600">
            L'equip de tràfic i el Conseller de Seguretat d'<strong className="text-zinc-950">Astra Nourweey Transports</strong> analitzen
            la compatibilitat química de la cisterna, el codi ONU i la ruta homologada per oferir-te la tarifa òptima.
          </p>
        </div>

        {/* 2-Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Column: Dades d'Atenció i Base Logística (Dark Graphite Card) */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-zinc-950 text-white border border-zinc-800 rounded-2xl p-6 sm:p-8 space-y-6 shadow-2xl">
              <h3 className="text-xl font-bold text-white border-b border-zinc-800 pb-4">
                Dades d'Atenció i Base Logística ADR
              </h3>

              <div className="space-y-6 text-sm">
                {/* Base Logística Central */}
                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-xl bg-zinc-900 border border-zinc-700 text-zinc-200 shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs uppercase font-mono tracking-wider text-zinc-400 mb-1">
                      Base Logística Central
                    </div>
                    <p className="text-white font-semibold leading-relaxed">
                      Polígon Industrial Zona Franca, Sector C<br />
                      08040 Barcelona, Espanya
                    </p>
                    <span className="text-xs text-zinc-400 mt-1 block">
                      Accés directe a estació de rentat EFTCO, Ronda del Litoral i corredor AP-7
                    </span>
                  </div>
                </div>

                {/* Telèfon de Tràfic i Rutes */}
                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-xl bg-zinc-900 border border-zinc-700 text-zinc-200 shrink-0">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs uppercase font-mono tracking-wider text-zinc-400 mb-1">
                      Telèfon de Tràfic ADR i Emergències
                    </div>
                    <div className="space-y-1">
                      <a
                        href="tel:+34931234567"
                        className="text-white hover:text-zinc-300 transition-colors font-mono font-bold text-base block"
                      >
                        +34 931 234 567
                      </a>
                      <a
                        href="tel:+34600000000"
                        className="text-zinc-300 hover:text-white transition-colors font-mono text-sm block"
                      >
                        +34 600 000 000 (Guàrdia ADR 24h)
                      </a>
                    </div>
                  </div>
                </div>

                {/* Correu de Cotitzacions */}
                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-xl bg-zinc-900 border border-zinc-700 text-zinc-200 shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs uppercase font-mono tracking-wider text-zinc-400 mb-1">
                      Correu de Cotitzacions i Fitxes FDS
                    </div>
                    <a
                      href="mailto:trafic@astranourweey.com"
                      className="text-white hover:text-zinc-300 transition-colors font-mono font-semibold"
                    >
                      trafic@astranourweey.com
                    </a>
                    <span className="text-xs text-zinc-400 mt-0.5 block">
                      Resposta formal amb disponibilitat de cisterna en menys de 2 hores
                    </span>
                  </div>
                </div>
              </div>

              {/* Operating Info Banner */}
              <div className="pt-4 border-t border-zinc-800 space-y-2 text-xs text-zinc-400">
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-zinc-200" />
                  <span>Departament de Tràfic Químic: Dl a Dv de 07:30 a 20:00 h</span>
                </div>
                <div className="flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-zinc-200" />
                  <span>Control telemètric GPS, pressió i temperatura en ruta 24/7</span>
                </div>
              </div>
            </div>

            {/* Commitment Box */}
            <div className="p-4 bg-zinc-100 border border-zinc-300 rounded-xl text-xs text-zinc-900 flex items-start gap-3 shadow-sm">
              <span className="text-zinc-950 text-lg font-bold">✓</span>
              <span>
                <strong>Compromís Astra Nourweey:</strong> Retorns freqüents de cisternes rentades EFTCO des dels
                principals pols petroquímics de Tarragona, Barcelona, Lió, Frankfurt i Anvers.
              </span>
            </div>
          </div>

          {/* Right Column: Formulari de Sol·licitud de Cotització ADR (Crisp Light Container) */}
          <div className="lg:col-span-7">
            <div className="bg-zinc-100 border border-zinc-300 rounded-2xl p-6 sm:p-10 shadow-xl">
              {submissionSuccess ? (
                /* Success Confirmation View */
                <div className="space-y-6 text-center py-4">
                  <div className="w-16 h-16 rounded-2xl bg-zinc-950 border border-zinc-700 p-1 flex items-center justify-center mx-auto text-white shadow-md">
                    <CheckCircle2 className="w-9 h-9" />
                  </div>

                  <div>
                    <h3 className="text-2xl font-bold text-zinc-950 tracking-tight">
                      Sol·licitud de Pressupost ADR Registrada!
                    </h3>
                    <p className="text-sm text-zinc-600 mt-2 max-w-md mx-auto">
                      El cap de tràfic químic assignat està verificant la disponibilitat de cisterna L4BH/L4BN i
                      certificat de rentat per a la teva ruta.
                    </p>
                  </div>

                  {/* Receipt Box */}
                  <div className="bg-white border border-zinc-300 rounded-xl p-5 text-left text-xs space-y-2.5 max-w-lg mx-auto shadow-sm">
                    <div className="flex justify-between items-center border-b border-zinc-200 pb-2">
                      <span className="text-zinc-500 uppercase font-mono font-semibold">Expedient Tràfic ADR</span>
                      <span className="font-mono font-bold text-zinc-950 text-sm">
                        {submissionSuccess.referenceCode}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-zinc-500">Sol·licitant / Empresa:</span>
                      <span className="text-zinc-950 font-bold">{submissionSuccess.data.nameOrCompany}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-zinc-500">Contacte:</span>
                      <span className="text-zinc-950 font-mono font-semibold">{submissionSuccess.data.contactEmailOrPhone}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-zinc-500">Itinerari:</span>
                      <span className="text-zinc-950 font-bold">
                        {submissionSuccess.data.originPoint} ➔ {submissionSuccess.data.destinationPoint}
                      </span>
                    </div>
                    <div className="pt-2 border-t border-zinc-200">
                      <span className="text-zinc-500 block mb-1 font-semibold">Matèria ADR i cisterna sol·licitada:</span>
                      <p className="text-zinc-800 bg-zinc-50 p-2.5 rounded-lg border border-zinc-200 font-mono text-[11px] whitespace-pre-line">
                        {submissionSuccess.data.cargoDetails}
                      </p>
                    </div>
                  </div>

                  <div className="pt-2">
                    <button
                      type="button"
                      onClick={handleReset}
                      className="inline-flex items-center gap-2 px-5 py-2.5 text-xs sm:text-sm font-bold text-white bg-zinc-950 hover:bg-zinc-800 rounded-lg transition-all cursor-pointer shadow-md"
                    >
                      <RefreshCw className="w-4 h-4" />
                      <span>Cotitzar una altra ruta ADR</span>
                    </button>
                  </div>
                </div>
              ) : (
                /* Active Form */
                <form
                  action="https://formspree.io/f/xgakgdak"
                  method="POST"
                  onSubmit={handleSubmit}
                  noValidate
                  className="space-y-5"
                >
                  <div className="border-b border-zinc-300 pb-4">
                    <h3 className="text-xl font-bold text-zinc-950 tracking-tight">
                      Sol·licitud de Cotització en Cisterna ADR
                    </h3>
                    <p className="text-xs sm:text-sm text-zinc-600 mt-1">
                      Indica els punts de càrrega/descàrrega i les dades de la matèria perillosa per obtenir tarifa en menys de 2 hores.
                    </p>
                  </div>

                  {/* Camp 1: Nom o Empresa */}
                  <div>
                    <label
                      htmlFor="nameOrCompany"
                      className="block text-xs font-bold text-zinc-800 uppercase tracking-wider mb-1.5"
                    >
                      Nom o Empresa Química / Industrial <span className="text-zinc-950">*</span>
                    </label>
                    <input
                      type="text"
                      id="nameOrCompany"
                      name="empresa_o_nom"
                      value={formData.nameOrCompany}
                      onChange={(e) => {
                        setFormData({ ...formData, nameOrCompany: e.target.value });
                        if (errors.nameOrCompany) setErrors({ ...errors, nameOrCompany: '' });
                      }}
                      placeholder="ex. Químiques del Llobregat S.A."
                      className={`w-full bg-white border ${
                        errors.nameOrCompany ? 'border-red-600' : 'border-zinc-300'
                      } rounded-lg px-4 py-2.5 text-sm text-zinc-950 placeholder-zinc-400 focus:outline-none focus:border-zinc-950 shadow-sm transition-colors`}
                    />
                    {errors.nameOrCompany && (
                      <p className="mt-1.5 text-xs text-red-600 flex items-center gap-1">
                        <AlertCircle className="w-3.5 h-3.5" />
                        <span>{errors.nameOrCompany}</span>
                      </p>
                    )}
                  </div>

                  {/* Camp 2: Correu Electrònic o Telèfon */}
                  <div>
                    <label
                      htmlFor="contactEmailOrPhone"
                      className="block text-xs font-bold text-zinc-800 uppercase tracking-wider mb-1.5"
                    >
                      Correu Electrònic o Telèfon de Contacte <span className="text-zinc-950">*</span>
                    </label>
                    <input
                      type="text"
                      id="contactEmailOrPhone"
                      name="contacte"
                      value={formData.contactEmailOrPhone}
                      onChange={(e) => {
                        setFormData({ ...formData, contactEmailOrPhone: e.target.value });
                        if (errors.contactEmailOrPhone) setErrors({ ...errors, contactEmailOrPhone: '' });
                      }}
                      placeholder="ex. logistica@empresa.com / 600 000 000"
                      className={`w-full bg-white border ${
                        errors.contactEmailOrPhone ? 'border-red-600' : 'border-zinc-300'
                      } rounded-lg px-4 py-2.5 text-sm text-zinc-950 placeholder-zinc-400 focus:outline-none focus:border-zinc-950 shadow-sm transition-colors`}
                    />
                    {errors.contactEmailOrPhone && (
                      <p className="mt-1.5 text-xs text-red-600 flex items-center gap-1">
                        <AlertCircle className="w-3.5 h-3.5" />
                        <span>{errors.contactEmailOrPhone}</span>
                      </p>
                    )}
                  </div>

                  {/* Grid: Punt d'Origen & Punt de Destí */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="originPoint"
                        className="block text-xs font-bold text-zinc-800 uppercase tracking-wider mb-1.5"
                      >
                        Planta d'Origen <span className="text-zinc-950">*</span>
                      </label>
                      <input
                        type="text"
                        id="originPoint"
                        name="planta_origen"
                        value={formData.originPoint}
                        onChange={(e) => {
                          setFormData({ ...formData, originPoint: e.target.value });
                          if (errors.originPoint) setErrors({ ...errors, originPoint: '' });
                        }}
                        placeholder="ex. Tarragona (Polígon Sud)"
                        className={`w-full bg-white border ${
                          errors.originPoint ? 'border-red-600' : 'border-zinc-300'
                        } rounded-lg px-4 py-2.5 text-sm text-zinc-950 placeholder-zinc-400 focus:outline-none focus:border-zinc-950 shadow-sm transition-colors`}
                      />
                      {errors.originPoint && (
                        <p className="mt-1.5 text-xs text-red-600 flex items-center gap-1">
                          <AlertCircle className="w-3.5 h-3.5" />
                          <span>{errors.originPoint}</span>
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="destinationPoint"
                        className="block text-xs font-bold text-zinc-800 uppercase tracking-wider mb-1.5"
                      >
                        Planta de Destí <span className="text-zinc-950">*</span>
                      </label>
                      <input
                        type="text"
                        id="destinationPoint"
                        name="planta_desti"
                        value={formData.destinationPoint}
                        onChange={(e) => {
                          setFormData({ ...formData, destinationPoint: e.target.value });
                          if (errors.destinationPoint) setErrors({ ...errors, destinationPoint: '' });
                        }}
                        placeholder="ex. Lió, França"
                        className={`w-full bg-white border ${
                          errors.destinationPoint ? 'border-red-600' : 'border-zinc-300'
                        } rounded-lg px-4 py-2.5 text-sm text-zinc-950 placeholder-zinc-400 focus:outline-none focus:border-zinc-950 shadow-sm transition-colors`}
                      />
                      {errors.destinationPoint && (
                        <p className="mt-1.5 text-xs text-red-600 flex items-center gap-1">
                          <AlertCircle className="w-3.5 h-3.5" />
                          <span>{errors.destinationPoint}</span>
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Camp 5: Detalls de la Càrrega ADR */}
                  <div>
                    <label
                      htmlFor="cargoDetails"
                      className="block text-xs font-bold text-zinc-800 uppercase tracking-wider mb-1.5"
                    >
                      Matèria ADR, Codi ONU i Tipus de Cisterna <span className="text-zinc-950">*</span>
                    </label>
                    <textarea
                      id="cargoDetails"
                      name="detalls_carrega_adr"
                      rows={3}
                      value={formData.cargoDetails}
                      onChange={(e) => {
                        setFormData({ ...formData, cargoDetails: e.target.value });
                        if (errors.cargoDetails) setErrors({ ...errors, cargoDetails: '' });
                      }}
                      placeholder="ex. 28.000 L · Classe 3 (ONU 1263), cisterna calorifugada L4BH amb bomba i rentat EFTCO"
                      className={`w-full bg-white border ${
                        errors.cargoDetails ? 'border-red-600' : 'border-zinc-300'
                      } rounded-lg px-4 py-2.5 text-sm text-zinc-950 placeholder-zinc-400 focus:outline-none focus:border-zinc-950 shadow-sm transition-colors leading-relaxed`}
                    />
                    {errors.cargoDetails && (
                      <p className="mt-1.5 text-xs text-red-600 flex items-center gap-1">
                        <AlertCircle className="w-3.5 h-3.5" />
                        <span>{errors.cargoDetails}</span>
                      </p>
                    )}
                  </div>

                  {submitError && (
                    <div className="p-3 rounded-lg bg-red-50 border border-red-200 text-xs text-red-700 flex items-start gap-2">
                      <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                      <span>{submitError}</span>
                    </div>
                  )}

                  {/* Botó d'enviament */}
                  <div className="pt-2">
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm sm:text-base font-bold text-white bg-zinc-950 hover:bg-zinc-800 active:scale-[0.99] disabled:opacity-75 rounded-lg shadow-xl transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900"
                    >
                      {isSubmitting ? (
                        <>
                          <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                          <span>Enviant sol·licitud de cotització ADR...</span>
                        </>
                      ) : (
                        <>
                          <span>Sol·licitar Cotització ADR</span>
                          <Send className="w-4 h-4" />
                        </>
                      )}
                    </button>
                    <p className="text-[11px] text-zinc-600 text-center mt-3">
                      Assignació directa al departament de tràfic químic d'Astra Nourweey. Resposta en menys de 120 minuts.
                    </p>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
