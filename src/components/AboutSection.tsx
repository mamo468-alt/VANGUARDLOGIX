import React from 'react';
import { Truck, ShieldCheck, Route, Award, CheckCircle2 } from 'lucide-react';

interface AboutSectionProps {
  onOpenConsultation: () => void;
}

export const AboutSection: React.FC<AboutSectionProps> = ({ onOpenConsultation }) => {
  const credentials = [
    {
      icon: Truck,
      title: 'Cisternes Acer Inoxidable AISI 316L',
      desc: 'Flota de més de 180 cisternes L4BH, L4BN i calorifugades amb aïllament tèrmic, vàlvules de seguretat i doble compartimentació homologada.',
    },
    {
      icon: ShieldCheck,
      title: 'Compliment Normatiu ADR & SQAS',
      desc: 'Avaluació de qualitat i seguretat química SQAS, Conseller de Seguretat ADR (DGSA) intern i protocols estrictes per a càrrega i descàrrega segura.',
    },
    {
      icon: Route,
      title: 'Control de Temperatura i Pressió 24/7',
      desc: 'Telemetria avançada en temps real que monitora la temperatura del producte, la pressió interna de la cuba i el posicionament GPS de la ruta.',
    },
    {
      icon: Award,
      title: 'Conductors Especialistes ADR Cisternes',
      desc: 'Xòfers amb formació continuada en manipulació de mercaderies perilloses, equips de protecció individual (EPI) complets i conducció defensiva.',
    },
  ];

  return (
    <section id="quisom" className="py-20 md:py-28 bg-zinc-100 border-t border-zinc-200 text-zinc-900 scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mb-16">
          <div className="text-xs sm:text-sm font-bold tracking-wide text-zinc-700 uppercase mb-2">
            Identitat & Seguretat Química
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-zinc-950 tracking-tight">
            Qui Som · Astra Nourweey Transports
          </h2>
          <p className="mt-4 text-base sm:text-lg text-zinc-600 leading-relaxed">
            A <strong className="text-zinc-950 font-bold">Astra Nourweey Transports</strong> som referents en el
            transport per carretera de mercaderies perilloses (ADR) en cisterna. Operem des de la nostra base
            a la Zona Franca de Barcelona i el hub químic de Tarragona cap a tota Espanya i Europa.
          </p>
        </div>

        {/* 2-Column Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch mb-16">
          <div className="lg:col-span-7 bg-white border border-zinc-300 rounded-2xl p-6 sm:p-8 flex flex-col justify-between shadow-lg">
            <div className="space-y-4 text-zinc-700 text-sm sm:text-base leading-relaxed">
              <h3 className="text-xl font-bold text-zinc-950 tracking-tight">
                Rigor tècnic i zero incidents en el transport químic a granel
              </h3>
              <p>
                El transport de líquids i productes químics ADR exigeix una precisió absoluta en cada operació:
                des de la compatibilitat química de l'acer inoxidable de la cisterna fins a la certificació de rentat
                interior EFTCO i la gestió documental de residus o matèries primeres.
              </p>
              <p>
                La nostra ubicació estratègica entre el Port de Barcelona i el complex petroquímic de Tarragona ens
                permet respondre amb agilitat a les demandes de càrrega nacional i internacional cap a França,
                Alemanya, Benelux i Itàlia.
              </p>
            </div>

            <div className="mt-8 pt-6 border-t border-zinc-200 grid grid-cols-3 gap-4 text-center">
              <div>
                <div className="text-2xl sm:text-3xl font-black text-zinc-950 font-mono tabular-nums">
                  +180
                </div>
                <div className="text-xs text-zinc-500 font-medium mt-1">Cisternes ADR</div>
              </div>
              <div>
                <div className="text-2xl sm:text-3xl font-black text-zinc-700 font-mono tabular-nums">
                  SQAS
                </div>
                <div className="text-xs text-zinc-500 font-medium mt-1">Avaluació Química</div>
              </div>
              <div>
                <div className="text-2xl sm:text-3xl font-black text-zinc-950 font-mono tabular-nums">
                  EFTCO
                </div>
                <div className="text-xs text-zinc-500 font-medium mt-1">Rentat Certificat</div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 bg-zinc-950 text-white border border-zinc-800 rounded-2xl p-6 sm:p-8 flex flex-col justify-between shadow-xl">
            <div>
              <div className="text-xs uppercase font-mono tracking-wider text-zinc-400 mb-3 font-bold">
                Certificacions i Protocols ADR
              </div>
              <h4 className="text-lg font-bold text-white mb-4">
                Màxima seguretat en cada càrrega i descàrrega
              </h4>
              <ul className="space-y-3.5 text-sm text-zinc-300">
                <li className="flex items-center gap-3">
                  <CheckCircle2 className="w-4 h-4 text-zinc-200 shrink-0" />
                  <span>Tractores Euro 6d equipades amb tallacorrents ADR EX/II i FL</span>
                </li>
                <li className="flex items-center gap-3">
                  <CheckCircle2 className="w-4 h-4 text-zinc-200 shrink-0" />
                  <span>Inspeccions periòdiques de pressió i estanquitat de cisternes al dia</span>
                </li>
                <li className="flex items-center gap-3">
                  <CheckCircle2 className="w-4 h-4 text-zinc-200 shrink-0" />
                  <span>Assessorament directe del nostre Conseller de Seguretat ADR (DGSA)</span>
                </li>
                <li className="flex items-center gap-3">
                  <CheckCircle2 className="w-4 h-4 text-zinc-200 shrink-0" />
                  <span>Certificats ISO 9001, ISO 14001 i compliment SQAS per a logística química</span>
                </li>
              </ul>
            </div>

            <div className="mt-8 pt-6 border-t border-zinc-800">
              <button
                type="button"
                onClick={onOpenConsultation}
                className="w-full py-3 px-4 text-xs sm:text-sm font-bold text-zinc-950 bg-gradient-to-r from-white via-zinc-100 to-zinc-300 hover:brightness-95 active:scale-[0.99] rounded-lg transition-all cursor-pointer text-center shadow-lg"
              >
                Consultar amb el Conseller ADR
              </button>
            </div>
          </div>
        </div>

        {/* 4 Pillar Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {credentials.map((cred, idx) => {
            const Icon = cred.icon;
            return (
              <div
                key={idx}
                className="bg-white border border-zinc-300 rounded-xl p-6 hover:border-zinc-950 transition-all shadow-md group"
              >
                <div className="w-10 h-10 rounded-lg bg-zinc-900 text-white flex items-center justify-center mb-4 border border-zinc-700">
                  <Icon className="w-5 h-5" />
                </div>
                <h4 className="text-base font-bold text-zinc-950 mb-2">{cred.title}</h4>
                <p className="text-xs sm:text-sm text-zinc-600 leading-relaxed">{cred.desc}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
