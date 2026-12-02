import React from 'react';
import { X, FileText, Lock, Cookie } from 'lucide-react';

export type LegalModalType = 'avis-legal' | 'privacitat' | 'cookies' | null;

interface LegalModalProps {
  type: LegalModalType;
  onClose: () => void;
}

export const LegalModal: React.FC<LegalModalProps> = ({ type, onClose }) => {
  if (!type) return null;

  const contentMap = {
    'avis-legal': {
      title: 'Avís Legal (Condicions Generals de Transport LOTT / CMR / ADR)',
      icon: FileText,
      body: (
        <div className="space-y-4 text-xs sm:text-sm text-zinc-300 leading-relaxed">
          <div className="p-3 bg-zinc-900 border border-zinc-700 rounded-lg text-zinc-200 text-xs">
            <strong>⚠️ Projecte Acadèmic:</strong> Aquesta és una web de prova generada exclusivament en l'àmbit estudiantil. Totes les empreses, dades de tràfic i tarifes són simulades.
          </div>
          <h4 className="font-bold text-white text-base">1. Marc Normatiu de Transport ADR en Cisterna</h4>
          <p>
            Tots els transports nacionals es regeixen per la Llei 16/1987 d'Ordenació dels Transports Terrestres (LOTT), el Reial Decret 97/2014 sobre operacions de transport de mercaderies perilloses per carretera i l'Acord Europeu ADR vigent. Els serveis internacionals queden sotmesos al Conveni CMR de Ginebra de 1956.
          </p>
          <h4 className="font-bold text-white text-base">2. Seguretat Química, Rentat EFTCO i Responsabilitat</h4>
          <p>
            Cada cisterna disposa d'inspeccions periòdiques vigents, codi de cisterna acreditat (L4BH / L4BN), certificat de rentat interior EFTCO abans de la càrrega i supervisió pel Conseller de Seguretat ADR (DGSA) sota estàndards SQAS.
          </p>
          <h4 className="font-bold text-white text-base">3. Carta de Port ADR i Fitxa de Dades de Seguretat</h4>
          <p>
            El carregador ha de facilitar prèviament la Fitxa de Dades de Seguretat (FDS), el codi ONU, el grup d'embalatge i les instruccions escrites ADR per emetre la carta de port CMR / ADR electrònica.
          </p>
        </div>
      ),
    },
    'privacitat': {
      title: 'Política de Privacitat',
      icon: Lock,
      body: (
        <div className="space-y-4 text-xs sm:text-sm text-zinc-300 leading-relaxed">
          <div className="p-3 bg-zinc-900 border border-zinc-700 rounded-lg text-zinc-200 text-xs">
            <strong>Protecció de Dades en Entorn Acadèmic:</strong> Les dades de cotització no s'emmagatzemen en bases de dades reals ni es cedeixen comercialment.
          </div>
          <h4 className="font-bold text-white text-base">1. Responsable del Tractament</h4>
          <p>
            Astra Nourweey Transports (Entorn de prova estudiantil), Base Logística Polígon Industrial Zona Franca Sector C, 08040 Barcelona. Correu de contacte: trafic@astranourweey.com.
          </p>
          <h4 className="font-bold text-white text-base">2. Finalitat de les Dades</h4>
          <p>
            Elaborar càlculs orientatius de flets en cisterna ADR, gestionar rutes simulades i prestar assistència tècnica en projectes formatius.
          </p>
          <h4 className="font-bold text-white text-base">3. Drets dels Usuaris</h4>
          <p>
            Pots exercir els teus drets d'accés, rectificació i supressió adreçant-te a l'adreça de correu indicada.
          </p>
        </div>
      ),
    },
    'cookies': {
      title: 'Política de Cookies',
      icon: Cookie,
      body: (
        <div className="space-y-4 text-xs sm:text-sm text-zinc-300 leading-relaxed">
          <div className="p-3 bg-zinc-900 border border-zinc-700 rounded-lg text-zinc-200 text-xs">
            Aquest portal utilitza cookies estrictament tècniques destinades al funcionament del simulador de rutes ADR i quilometratge.
          </div>
          <h4 className="font-bold text-white text-base">Tipus de Cookies:</h4>
          <ul className="list-disc pl-5 space-y-1.5 text-zinc-400">
            <li><strong>Cookies Tècniques Necessàries:</strong> Permeten navegar entre seccions i carregar taules de tarifes sense recàrrega brusca.</li>
            <li><strong>Cookies de Sessió:</strong> Conserven la selecció de distància temporal en la calculadora per km.</li>
            <li><strong>Sense Publicitat de Tercers:</strong> No es recullen galetes publicitàries ni rastrejadors externs.</li>
          </ul>
        </div>
      ),
    },
  };

  const active = contentMap[type];
  const Icon = active.icon;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-sm overflow-y-auto">
      <div className="relative w-full max-w-xl bg-zinc-950 border border-zinc-800 rounded-2xl shadow-2xl overflow-hidden my-8 text-white">
        <div className="flex items-center justify-between px-6 py-4 bg-black border-b border-zinc-800">
          <div className="flex items-center gap-2.5">
            <div className="p-1.5 bg-gradient-to-r from-white to-zinc-300 text-zinc-950 rounded-lg">
              <Icon className="w-4 h-4" />
            </div>
            <h3 className="text-base sm:text-lg font-bold text-white">{active.title}</h3>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-zinc-400 hover:text-white rounded-lg hover:bg-zinc-900 transition-colors cursor-pointer"
            aria-label="Tancar modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 max-h-[65vh] overflow-y-auto">{active.body}</div>

        <div className="px-6 py-4 bg-black border-t border-zinc-800 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 text-xs sm:text-sm font-bold text-zinc-950 bg-gradient-to-r from-white via-zinc-100 to-zinc-300 hover:brightness-95 rounded-lg transition-colors cursor-pointer"
          >
            Entès i Tancar
          </button>
        </div>
      </div>
    </div>
  );
};
