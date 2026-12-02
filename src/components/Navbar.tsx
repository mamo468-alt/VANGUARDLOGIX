import React, { useState, useEffect } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { NavSection } from '../types';

interface NavbarProps {
  activeSection: NavSection;
  onNavigate: (section: NavSection) => void;
  onOpenQuote: () => void;
}

export const BrandLogo: React.FC<{ size?: 'sm' | 'md' | 'lg'; lightTheme?: boolean }> = ({
  size = 'md',
  lightTheme = false,
}) => {
  const iconSizes = {
    sm: 'w-8 h-8',
    md: 'w-10 h-10',
    lg: 'w-12 h-12',
  };

  return (
    <div className="flex items-center gap-3">
      {/* Brushed steel & obsidian emblem for ASTRA NOURWEEY */}
      <div
        className={`${iconSizes[size]} shrink-0 rounded-xl bg-gradient-to-br from-zinc-900 via-zinc-950 to-black p-1.5 flex items-center justify-center shadow-xl shadow-black/50 border border-zinc-600/50 relative group`}
        aria-hidden="true"
      >
        <div className="absolute inset-0 rounded-xl bg-zinc-400/10 blur-sm pointer-events-none" />

        <svg
          viewBox="0 0 48 48"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-full relative z-10"
        >
          <defs>
            <linearGradient id="steelGradPrimary" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="45%" stopColor="#D4D4D8" />
              <stop offset="80%" stopColor="#71717A" />
              <stop offset="100%" stopColor="#3F3F46" />
            </linearGradient>
            <linearGradient id="steelGradAccent" x1="100%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="50%" stopColor="#E4E4E7" />
              <stop offset="100%" stopColor="#A1A1AA" />
            </linearGradient>
            <linearGradient id="shieldRimSteel" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#E4E4E7" stopOpacity="0.85" />
              <stop offset="100%" stopColor="#52525B" stopOpacity="0.45" />
            </linearGradient>
          </defs>

          {/* Faceted Crest Diamond Contour */}
          <path
            d="M24 3L41 12V30L24 45L7 30V12L24 3Z"
            stroke="url(#shieldRimSteel)"
            strokeWidth="1.5"
            fill="#09090b"
          />

          {/* Forward Aerodynamic Highway Wings */}
          <path
            d="M10 16L24 26L38 16"
            stroke="url(#steelGradPrimary)"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M13 22L24 31L35 22"
            stroke="url(#steelGradPrimary)"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeOpacity="0.85"
          />

          {/* Astra Northern Compass / Star */}
          <path d="M24 6L26.5 19L24 23L21.5 19L24 6Z" fill="url(#steelGradPrimary)" />
          <path d="M24 41L26 31L24 28L22 31L24 41Z" fill="url(#steelGradPrimary)" fillOpacity="0.75" />

          {/* Star Horizontal Wings */}
          <path d="M14 20L21 21.5L24 22L21 22.5L14 20Z" fill="url(#steelGradAccent)" />
          <path d="M34 20L27 21.5L24 22L27 22.5L34 20Z" fill="url(#steelGradAccent)" />

          {/* Central North Star Spark */}
          <circle cx="24" cy="22" r="2.2" fill="#FFFFFF" />
          <circle cx="24" cy="22" r="1.2" fill="#71717A" />
        </svg>
      </div>

      {/* Brand Lockup: ASTRA NOURWEEY with TRANSPORTS in small letters */}
      <div className="flex flex-col">
        <div className="flex items-center gap-1.5 leading-none">
          <span
            className={`font-black tracking-tight text-lg md:text-xl ${
              lightTheme ? 'text-zinc-950' : 'text-white'
            }`}
          >
            ASTRA
          </span>
          <span className="text-steel-gradient font-black tracking-tight text-lg md:text-xl">
            NOURWEEY
          </span>
        </div>
        <span
          className={`text-[9px] md:text-[10px] font-bold uppercase tracking-[0.32em] mt-0.5 leading-tight ${
            lightTheme ? 'text-zinc-600' : 'text-zinc-400'
          }`}
        >
          TRANSPORTS
        </span>
      </div>
    </div>
  );
};

export const Navbar: React.FC<NavbarProps> = ({
  activeSection,
  onNavigate,
  onOpenQuote,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems: { id: NavSection; label: string }[] = [
    { id: 'inici', label: 'Inici' },
    { id: 'serveis', label: 'Cisternes ADR' },
    { id: 'tarifes', label: 'Tarifes Orientatives' },
    { id: 'seguiment', label: 'Seguiment' },
    { id: 'quisom', label: 'Qui Som' },
    { id: 'contacte', label: 'Contacte i Cotització' },
  ];

  const handleNavClick = (id: NavSection) => {
    onNavigate(id);
    setMobileMenuOpen(false);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        isScrolled
          ? 'bg-zinc-950/92 backdrop-blur-md border-b border-zinc-800/80 py-3 shadow-2xl shadow-black/80'
          : 'bg-zinc-950/50 backdrop-blur-sm border-b border-zinc-800/40 py-4 md:py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-6 md:gap-8">
          {/* Zone 1: Bespoke Brand Emblem & Name */}
          <button
            onClick={() => handleNavClick('inici')}
            className="flex items-center text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-400 rounded-xl transition-opacity hover:opacity-95 cursor-pointer"
            aria-label="Astra Nourweey Transports Inici"
          >
            <BrandLogo size="md" />
          </button>

          {/* Zone 2: Navigation Links */}
          <nav
            className="hidden lg:flex items-center gap-7 text-sm font-medium"
            aria-label="Navegació principal"
          >
            {navItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className={`relative py-1 whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    isActive
                      ? 'text-white font-bold'
                      : 'text-zinc-400 hover:text-white'
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-white via-zinc-300 to-zinc-500 rounded-full" />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: 1 Primary Action */}
          <div className="hidden sm:flex items-center gap-3 shrink-0">
            <button
              onClick={onOpenQuote}
              className="inline-flex items-center gap-2 px-4 py-2 text-xs md:text-sm font-bold text-zinc-950 bg-gradient-to-r from-white via-zinc-100 to-zinc-300 hover:brightness-105 active:scale-[0.98] rounded-lg shadow-md shadow-black/30 transition-all whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-400"
            >
              <span>Demanar Cotització</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex lg:hidden items-center gap-2">
            <button
              onClick={onOpenQuote}
              className="sm:hidden px-3 py-1.5 text-xs font-bold text-zinc-950 bg-zinc-200 rounded-md"
            >
              Cotització
            </button>
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-zinc-300 hover:text-white rounded-lg hover:bg-zinc-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-400"
              aria-label={mobileMenuOpen ? 'Tancar menú' : 'Obrir menú'}
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-zinc-950 border-b border-zinc-800 px-4 pt-3 pb-6 shadow-2xl animate-in slide-in-from-top duration-200">
          <nav className="flex flex-col space-y-2">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`flex items-center justify-between px-3 py-2.5 rounded-lg text-sm text-left font-medium transition-colors ${
                  activeSection === item.id
                    ? 'bg-zinc-900 text-white font-semibold'
                    : 'text-zinc-400 hover:bg-zinc-900/60 hover:text-white'
                }`}
              >
                <span>{item.label}</span>
                {activeSection === item.id && (
                  <span className="w-1.5 h-1.5 rounded-full bg-zinc-300" />
                )}
              </button>
            ))}
            <div className="pt-3 border-t border-zinc-800">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenQuote();
                }}
                className="w-full flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-bold text-zinc-950 bg-gradient-to-r from-white via-zinc-100 to-zinc-300 rounded-lg shadow-lg"
              >
                <span>Demanar Cotització</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
};
