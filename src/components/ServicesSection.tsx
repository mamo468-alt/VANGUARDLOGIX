import React, { useState } from 'react';
import { Check, ArrowRight } from 'lucide-react';

interface ServicesSectionProps {
  onSelectServiceForQuote: (serviceName: string) => void;
  onOpenConsultationWithService: (serviceName: string) => void;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({
  onSelectServiceForQuote,
  onOpenConsultationWithService,
}) => {
  const [activeFilter, setActiveFilter] = useState<'tots' | 'nacional' | 'internacional'>('tots');

  const services = [
    {
      id: 'nacional',
      title: 'Transport Nacional ADR en Cisterna',
      subtitle: 'Cobertura química i industrial peninsular · 24h / 48h',
      description:
        'Transport per carretera a tot l\'Estat de líquids perillosos i productes químics a granel. Connectem els pols petroquímics de Tarragona, Barcelona, Huelva, Castelló i País Basc amb plantes industrials.',
      image: '/src/assets/images/service_adr_national_tanker_1796228121144.jpg',
      imageAlt: 'Camió cisterna ADR en moll de càrrega química industrial a Espanya',
      features: [
        'Cisternes calorifugades amb calefacció per vapor o aigua calenta.',
        'Bombes de descàrrega autònomes, compressors i mànegues certificades.',
      ],
      specs: [
        'Capacitats de 28.000 a 35.000 litres (monocuba o fins a 4 compartiments)',
        'Xòfers titulars amb autorització ADR Cisternes i equips EPI complets',
        'Documentació electrònica de control i certificat de rentat EFTCO',
      ],
      badge: 'Nacional · L4BH / L4BN',
    },
    {
      id: 'internacional',
      title: 'Transport Internacional ADR en Cisterna',
      subtitle: 'Corredors europeus · Conveni ADR & CMR',
      description:
        'Línies regulars per carretera entre Espanya i els principals clústers químics d\'Europa (França, Alemanya, Bèlgica, Països Baixos i Itàlia), complint rigorosament les restriccions de túnels i rutes ADR.',
      image: '/src/assets/images/service_adr_international_tanker_1796228121272.jpg',
      imageAlt: 'Camió cisterna ADR internacional creuant un viaducte europeu',
      features: [
        'Doble tripulació ADR per a trànsits directes d\'urgència sense interrupcions.',
        'Planificació de rutes homologades amb control de túnels i carta CMR / ADR.',
      ],
      specs: [
        'Connexions directes amb Lió, Marsella, Anvers, Rotterdam, Frankfurt i Milà',
        'Cisternes pressuritzades i d\'acer inoxidable AISI 316L resistents a àcids',
        'Supervisió per Conseller de Seguretat ADR (DGSA) i protocol SQAS',
      ],
      badge: 'Internacional · CMR & ADR',
    },
  ];

  const filteredServices =
    activeFilter === 'tots'
      ? services
      : services.filter((s) => s.id === activeFilter);

  return (
    <section id="serveis" className="py-20 md:py-28 bg-zinc-100 border-t border-zinc-200 text-zinc-900 scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mb-12">
          <div className="text-xs sm:text-sm font-bold tracking-wide text-zinc-700 uppercase mb-2">
            Catàleg de Serveis en Cisterna ADR
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-zinc-950 tracking-tight">
            Transport de Mercaderies Perilloses per Carretera
          </h2>
          <p className="mt-4 text-base sm:text-lg text-zinc-600 leading-relaxed">
            A <strong className="text-zinc-950">Astra Nourweey Transports</strong> estem especialitzats en exclusiva en
            el transport nacional i internacional de mercaderies ADR en cisterna, garantint traçabilitat tècnica i màxima seguretat.
          </p>

          {/* Interactive Filter Tabs */}
          <div className="mt-8 flex flex-wrap gap-2 p-1.5 bg-white border border-zinc-300 rounded-xl shadow-sm inline-flex">
            <button
              onClick={() => setActiveFilter('tots')}
              className={`px-4 py-2 text-xs sm:text-sm font-semibold rounded-lg transition-all cursor-pointer whitespace-nowrap ${
                activeFilter === 'tots'
                  ? 'bg-zinc-950 text-white shadow-sm'
                  : 'text-zinc-600 hover:text-zinc-950'
              }`}
            >
              Totes les Operacions ADR
            </button>
            <button
              onClick={() => setActiveFilter('nacional')}
              className={`px-4 py-2 text-xs sm:text-sm font-semibold rounded-lg transition-all cursor-pointer whitespace-nowrap ${
                activeFilter === 'nacional'
                  ? 'bg-zinc-950 text-white shadow-sm'
                  : 'text-zinc-600 hover:text-zinc-950'
              }`}
            >
              Cisternes ADR Nacional
            </button>
            <button
              onClick={() => setActiveFilter('internacional')}
              className={`px-4 py-2 text-xs sm:text-sm font-semibold rounded-lg transition-all cursor-pointer whitespace-nowrap ${
                activeFilter === 'internacional'
                  ? 'bg-zinc-950 text-white shadow-sm'
                  : 'text-zinc-600 hover:text-zinc-950'
              }`}
            >
              Cisternes ADR Internacional
            </button>
          </div>
        </div>

        {/* 2 Services Cards Grid */}
        <div className={`grid grid-cols-1 ${filteredServices.length > 1 ? 'lg:grid-cols-2' : 'lg:grid-cols-1 max-w-3xl'} gap-8 mb-16`}>
          {filteredServices.map((service) => (
            <div
              key={service.id}
              className="bg-white rounded-2xl border border-zinc-300 overflow-hidden flex flex-col justify-between hover:border-zinc-950 hover:shadow-2xl transition-all duration-300 shadow-md group"
            >
              <div>
                {/* Photo Container */}
                <div className="aspect-[4/3] w-full overflow-hidden relative bg-zinc-200">
                  <img
                    src={service.image}
                    alt={service.imageAlt}
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500 ease-out"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />

                  <div className="absolute top-4 left-4 flex items-center gap-2">
                    <span className="px-3 py-1 bg-zinc-950/90 backdrop-blur-md border border-zinc-600 rounded-md font-mono text-xs text-zinc-100 font-bold shadow-sm">
                      {service.badge}
                    </span>
                  </div>

                  <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-white">
                    <span className="text-xs font-mono uppercase tracking-wider text-zinc-200 font-semibold drop-shadow">
                      Cisternes Acer Inox AISI 316L
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6 sm:p-7">
                  <h3 className="text-xl font-bold text-zinc-950 tracking-tight mb-1 group-hover:text-zinc-700 transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-xs text-zinc-600 font-mono uppercase tracking-wider font-semibold mb-4">
                    {service.subtitle}
                  </p>
                  <p className="text-sm text-zinc-700 leading-relaxed mb-6">
                    {service.description}
                  </p>

                  {/* Features */}
                  <div className="space-y-3 pt-5 border-t border-zinc-200 mb-6">
                    <div className="text-xs uppercase font-mono tracking-wider text-zinc-800 font-bold">
                      Equipament i Seguretat
                    </div>
                    {service.features.map((feat, idx) => (
                      <div key={idx} className="flex items-start gap-2.5 text-sm text-zinc-800">
                        <div className="mt-0.5 rounded-full p-0.5 bg-zinc-200 text-zinc-900 shrink-0">
                          <Check className="w-3.5 h-3.5 text-zinc-950" />
                        </div>
                        <span className="font-medium">{feat}</span>
                      </div>
                    ))}
                  </div>

                  {/* Specs */}
                  <div className="bg-zinc-50 rounded-xl p-4 border border-zinc-200 text-xs text-zinc-700 space-y-1.5">
                    <div className="font-bold text-zinc-950 mb-1">Especificacions tècniques:</div>
                    {service.specs.map((spec, idx) => (
                      <div key={idx} className="flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-zinc-700" />
                        <span>{spec}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Card Action Footer */}
              <div className="p-6 pt-0 flex flex-col sm:flex-row gap-2.5">
                <button
                  onClick={() => onSelectServiceForQuote(service.title)}
                  className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs sm:text-sm font-bold text-white bg-zinc-950 hover:bg-zinc-800 active:scale-[0.99] rounded-lg shadow-sm transition-all cursor-pointer"
                >
                  <span>Cotitzar Cisterna ADR</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  onClick={() => onOpenConsultationWithService(service.title)}
                  className="inline-flex items-center justify-center px-4 py-2.5 text-xs sm:text-sm font-semibold text-zinc-800 bg-zinc-100 hover:bg-zinc-200 border border-zinc-300 rounded-lg transition-colors cursor-pointer"
                >
                  <span>Fitxa Tècnica</span>
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Dedicated ADR Tanker Fleet Photography Showcase */}
        <div className="bg-zinc-950 text-white border border-zinc-800 rounded-2xl overflow-hidden shadow-2xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-center">
            <div className="lg:col-span-7 relative h-72 sm:h-96 lg:h-full min-h-[340px] overflow-hidden">
              <img
                src="/src/assets/images/fleet_adr_tankers_terminal_1796228120541.jpg"
                alt="Flota de camions cisterna ADR Astra Nourweey Transports en terminal de càrrega química"
                className="w-full h-full object-cover object-center"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-black/25 to-zinc-950 hidden lg:block" />
              <div className="absolute bottom-4 left-4 px-3 py-1 bg-zinc-950/90 backdrop-blur-md rounded-md text-xs font-mono text-zinc-200 border border-zinc-700">
                Astra Nourweey · Terminal de Cisternes ADR Zona Franca (Barcelona)
              </div>
            </div>

            <div className="lg:col-span-5 p-6 sm:p-8 lg:p-10 space-y-5">
              <div className="text-xs uppercase font-mono tracking-wider text-zinc-400 font-bold">
                Classes ADR i Tipus de Cisternes
              </div>
              <h3 className="text-2xl font-black text-white tracking-tight">
                Flota Especialitzada per a Producte Químic a Granel
              </h3>
              <p className="text-sm text-zinc-300 leading-relaxed">
                Cada cisterna passa per estacions de rentat certificades EFTCO amb segellat de boques d'home
                i vàlvules, garantint zero contaminació en productes químics d'alta puresa.
              </p>

              <div className="grid grid-cols-2 gap-3 text-xs">
                <div className="p-3 bg-zinc-900 border border-zinc-800 rounded-xl">
                  <div className="font-bold text-white mb-1">Classe 3 · Inflamables</div>
                  <p className="text-zinc-400">Dissolvents, alcohols, hidrocarburs i resines líquides.</p>
                </div>
                <div className="p-3 bg-zinc-900 border border-zinc-800 rounded-xl">
                  <div className="font-bold text-white mb-1">Classe 8 · Corrosius</div>
                  <p className="text-zinc-400">Àcids, sosa càustica i bases en cisternes L4BN / L4BH.</p>
                </div>
                <div className="p-3 bg-zinc-900 border border-zinc-800 rounded-xl">
                  <div className="font-bold text-white mb-1">Classes 5 i 6 · Tòxics</div>
                  <p className="text-zinc-400">Peròxids, comburents i compostos tòxics sota precinte.</p>
                </div>
                <div className="p-3 bg-zinc-900 border border-zinc-800 rounded-xl">
                  <div className="font-bold text-white mb-1">Classe 9 · Calents</div>
                  <p className="text-zinc-400">Líquids a temperatura elevada amb calefacció autònoma.</p>
                </div>
              </div>

              <div className="pt-2">
                <button
                  onClick={() => onSelectServiceForQuote('Transport Nacional ADR en Cisterna')}
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 text-xs sm:text-sm font-bold text-zinc-950 bg-gradient-to-r from-white via-zinc-100 to-zinc-300 hover:brightness-95 rounded-lg transition-all cursor-pointer shadow-md"
                >
                  <span>Consultar Disponibilitat de Cisterna</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
