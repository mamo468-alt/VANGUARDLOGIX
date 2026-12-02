/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ServicesSection } from './components/ServicesSection';
import { RatesSection } from './components/RatesSection';
import { AboutSection } from './components/AboutSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { QuoteSimulatorModal } from './components/QuoteSimulatorModal';
import { LegalModal, LegalModalType } from './components/LegalModal';
import TrackingPage from './app/tracking/page';
import { NavSection } from './types';

export default function App() {
  const [activeSection, setActiveSection] = useState<NavSection>(() => {
    if (typeof window !== 'undefined' && window.location.pathname === '/tracking') {
      return 'seguiment';
    }
    return 'inici';
  });
  const [isQuoteModalOpen, setIsQuoteModalOpen] = useState(false);
  const [preselectedService, setPreselectedService] = useState<string>('Transport Nacional ADR en Cisterna');
  const [contactInitialData, setContactInitialData] = useState<{
    service?: string;
    route?: string;
    estimate?: string;
    details?: string;
  } | null>(null);
  const [legalModalType, setLegalModalType] = useState<LegalModalType>(null);

  useEffect(() => {
    const handlePopState = () => {
      if (window.location.pathname === '/tracking') {
        setActiveSection('seguiment');
      } else {
        setActiveSection('inici');
      }
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const handleNavigate = (section: NavSection) => {
    const wasTracking = activeSection === 'seguiment';
    setActiveSection(section);

    if (section === 'seguiment') {
      if (window.location.pathname !== '/tracking') {
        window.history.pushState({}, '', '/tracking');
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    if (window.location.pathname === '/tracking') {
      window.history.pushState({}, '', '/');
    }

    if (section === 'inici') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      const scrollToTarget = () => {
        const el = document.getElementById(section);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
        }
      };

      if (wasTracking) {
        setTimeout(scrollToTarget, 60);
      } else {
        scrollToTarget();
      }
    }
  };

  const handleOpenQuote = (serviceName?: string) => {
    if (serviceName) {
      setPreselectedService(serviceName);
    }
    setIsQuoteModalOpen(true);
  };

  const handleSelectRouteForQuote = (routeData: { service: string; route: string; estimate: string }) => {
    setContactInitialData({
      service: routeData.service,
      route: routeData.route,
      estimate: routeData.estimate,
      details: `Sol·licitud de reserva de cisterna ADR per a la ruta: ${routeData.route}.
Modalitat: ${routeData.service}.
Bàrem orientatiu seleccionat: ${routeData.estimate}.`,
    });
    handleNavigate('contacte');
  };

  const handleTransferToContact = (data: { service: string; route: string; estimate: string; details: string }) => {
    setContactInitialData(data);
    handleNavigate('contacte');
  };

  const handleOpenConsultationWithService = (serviceName: string) => {
    setContactInitialData({
      service: serviceName,
      details: `Sol·licitud de disponibilitat de cisterna ADR per a: ${serviceName}.
Preguem confirmació de codi de cisterna (L4BH / L4BN), certificat de rentat EFTCO i dates disponibles.`,
    });
    handleNavigate('contacte');
  };

  return (
    <div className="min-h-screen bg-zinc-950 text-white flex flex-col font-sans selection:bg-zinc-300 selection:text-zinc-950">
      {/* 1. BARRA DE NAVEGACIÓ SUPERIOR (NAVBAR) */}
      <Navbar
        activeSection={activeSection}
        onNavigate={handleNavigate}
        onOpenQuote={() => handleOpenQuote()}
      />

      {/* CONTINGUT PRINCIPAL */}
      <main className="flex-1">
        {activeSection === 'seguiment' ? (
          <TrackingPage onBack={() => handleNavigate('inici')} />
        ) : (
          <>
            {/* 2. PORTADA (HERO SECTION) */}
            <Hero
              onOpenQuote={() => handleOpenQuote()}
              onScrollToRates={() => handleNavigate('tarifes')}
            />

            {/* 3. CATÀLEG DE SERVEIS EN CISTERNA ADR */}
            <ServicesSection
              onSelectServiceForQuote={(name) => handleOpenQuote(name)}
              onOpenConsultationWithService={handleOpenConsultationWithService}
            />

            {/* 4. SECCIÓ DE TARIFES ORIENTATIVES ADR */}
            <RatesSection onSelectRouteForQuote={handleSelectRouteForQuote} />

            {/* 5. SECCIÓ QUI SOM */}
            <AboutSection
              onOpenConsultation={() => handleOpenConsultationWithService('Consulta Tècnica Flota Cisternes ADR')}
            />

            {/* 6. SECCIÓ DE CONTACTE I SOL·LICITUD DE PRESSUPOST */}
            <ContactSection initialData={contactInitialData} />
          </>
        )}
      </main>

      {/* 7. FOOTER CORPORATIU */}
      <Footer
        onOpenLegal={(type) => setLegalModalType(type)}
        onNavigate={handleNavigate}
        onOpenQuote={() => handleOpenQuote()}
      />

      {/* MODALS */}
      <QuoteSimulatorModal
        isOpen={isQuoteModalOpen}
        onClose={() => setIsQuoteModalOpen(false)}
        preselectedService={preselectedService}
        onTransferToContact={handleTransferToContact}
      />

      <LegalModal
        type={legalModalType}
        onClose={() => setLegalModalType(null)}
      />
    </div>
  );
}
