/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { ContactSection } from './components/ContactSection';
import { EmailComposeModal } from './components/EmailComposeModal';
import { FaqSection } from './components/FaqSection';
import { FirestoreErrorBoundary } from './components/FirestoreErrorBoundary';
import { FloatingActions } from './components/FloatingActions';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { OrderFlowSection } from './components/OrderFlowSection';
import { PageLoader } from './components/PageLoader';
import { PortfolioSection } from './components/PortfolioSection';
import { PricelistSection } from './components/PricelistSection';
import { ServicesSection } from './components/ServicesSection';
import { TestimonialsSection } from './components/TestimonialsSection';

export default function App() {
  const [highlightedPackageId, setHighlightedPackageId] = useState<string | null>(null);
  const [isEmailModalOpen, setIsEmailModalOpen] = useState(false);

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#0A0A0A]">
      <PageLoader />
      <Navbar />

      <main className="flex-1">
        <HeroSection />
        <AboutSection />
        <ServicesSection onSelectPackage={(pkgId) => setHighlightedPackageId(pkgId)} />
        <PricelistSection highlightedPackageId={highlightedPackageId} />
        <PortfolioSection />
        <OrderFlowSection />
        <FaqSection />
        <FirestoreErrorBoundary>
          <TestimonialsSection />
        </FirestoreErrorBoundary>
        <ContactSection onOpenEmailModal={() => setIsEmailModalOpen(true)} />
      </main>

      <Footer onOpenEmailModal={() => setIsEmailModalOpen(true)} />
      <FloatingActions />
      <EmailComposeModal
        isOpen={isEmailModalOpen}
        onClose={() => setIsEmailModalOpen(false)}
      />
    </div>
  );
}
