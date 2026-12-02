import React from 'react';
import { BrandLogo } from './Navbar';
import { LegalModalType } from './LegalModal';
import { NavSection } from '../types';
import { AlertTriangle, ArrowUp } from 'lucide-react';

interface FooterProps {
  onOpenLegal: (type: LegalModalType) => void;
  onNavigate: (section: NavSection) => void;
  onOpenQuote: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  onOpenLegal,
  onNavigate,
  onOpenQuote,
}) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-black border-t border-zinc-800 text-zinc-400 text-sm">
      {/* Avís Acadèmic Obligatori Requerit */}
      <div className="bg-zinc-900 border-b border-zinc-800 py-3 px-4">
        <div className="max-w-7xl mx-auto flex items-center justify-center gap-2 text-center text-xs text-zinc-200 font-semibold">
          <AlertTriangle className="w-4 h-4 shrink-0 text-zinc-300" />
          <span>
            ⚠️ <strong>Projecte Acadèmic:</strong> Aquesta és una web de prova generada exclusivament en l'àmbit estudiantil.
          </span>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 items-start">
          {/* Brand Column */}
          <div className="lg:col-span-5 space-y-4">
            <BrandLogo size="md" />

            <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed max-w-sm">
              Operador especialista en transport nacional i internacional de mercaderies perilloses ADR en cisterna
              d'acer inoxidable AISI 316L amb base operativa a la Zona Franca de Barcelona.
            </p>
            <div className="pt-2 text-xs text-zinc-500 font-mono">
              Base Logística Zona Franca Sector C · 08040 Barcelona · Conveni ADR, CMR &amp; LOTT
            </div>
          </div>

          {/* Nav Quick Links */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-xs uppercase font-mono tracking-wider text-zinc-300 font-semibold">
              Menú de Navegació
            </h4>
            <ul className="space-y-2 text-xs sm:text-sm">
              <li>
                <button
                  onClick={() => onNavigate('inici')}
                  className="hover:text-white transition-colors cursor-pointer text-left"
                >
                  Inici
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('serveis')}
                  className="hover:text-white transition-colors cursor-pointer text-left"
                >
                  Cisternes ADR
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('tarifes')}
                  className="hover:text-white transition-colors cursor-pointer text-left"
                >
                  Tarifes Orientatives
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('seguiment')}
                  className="hover:text-white transition-colors cursor-pointer text-left"
                >
                  Seguiment d'Enviaments
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('quisom')}
                  className="hover:text-white transition-colors cursor-pointer text-left"
                >
                  Qui Som
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('contacte')}
                  className="hover:text-white transition-colors cursor-pointer text-left"
                >
                  Contacte i Cotització
                </button>
              </li>
            </ul>
          </div>

          {/* Operational Services Column */}
          <div className="lg:col-span-4 space-y-3">
            <h4 className="text-xs uppercase font-mono tracking-wider text-zinc-300 font-semibold">
              Divisions de Tràfic ADR
            </h4>
            <div className="space-y-2 text-xs sm:text-sm">
              <div className="text-zinc-300">Transport Nacional ADR en Cisterna (24h/48h)</div>
              <div className="text-zinc-300">Transport Internacional ADR en Cisterna (Europa)</div>
              <div className="pt-2">
                <button
                  onClick={onOpenQuote}
                  className="inline-flex items-center gap-2 px-3.5 py-1.5 text-xs font-bold text-zinc-950 bg-gradient-to-r from-white via-zinc-100 to-zinc-300 hover:brightness-95 rounded-lg transition-all cursor-pointer"
                >
                  Calcular Pressupost ADR
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Legal & Copyright Bar */}
        <div className="mt-12 pt-8 border-t border-zinc-900 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-zinc-500">
          <div className="flex flex-wrap items-center justify-center md:justify-start gap-2">
            <span>© 2026 Astra Nourweey Transports. Tots els drets reservats.</span>
            <span aria-hidden="true" className="text-zinc-700">|</span>
            {/* Increment version and update date on every future change */}
            <span className="font-mono text-zinc-400">02/12/2026 · Versió 02</span>
          </div>

          {/* Enllaços Legals (Ficticis) */}
          <div className="flex flex-wrap items-center gap-4 sm:gap-6">
            <button
              onClick={() => onOpenLegal('avis-legal')}
              className="hover:text-white transition-colors cursor-pointer"
            >
              Avís Legal (Condicions Generals de Transport LOTT / CMR / ADR)
            </button>
            <span aria-hidden="true">·</span>
            <button
              onClick={() => onOpenLegal('privacitat')}
              className="hover:text-white transition-colors cursor-pointer"
            >
              Política de Privacitat
            </button>
            <span aria-hidden="true">·</span>
            <button
              onClick={() => onOpenLegal('cookies')}
              className="hover:text-white transition-colors cursor-pointer"
            >
              Política de Cookies
            </button>
          </div>

          <div>
            <button
              onClick={scrollToTop}
              className="p-2 rounded-lg bg-zinc-900 hover:bg-zinc-800 text-zinc-400 hover:text-white transition-colors flex items-center gap-1.5 cursor-pointer"
              aria-label="Tornar a dalt"
            >
              <span>Dalt</span>
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
