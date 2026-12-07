/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { ServicesSection } from './components/ServicesSection';
import { AddressSection } from './components/AddressSection';
import { Footer } from './components/Footer';
import { FloatingWhatsAppButton } from './components/FloatingWhatsAppButton';

export default function App() {
  useEffect(() => {
    const currentUrl = window.location.origin + window.location.pathname;

    if (!document.querySelector('link[rel="canonical"]')) {
      const link = document.createElement('link');
      link.rel = 'canonical';
      link.href = currentUrl;
      document.head.appendChild(link);
    }

    if (!document.querySelector('meta[property="og:url"]')) {
      const meta = document.createElement('meta');
      meta.setAttribute('property', 'og:url');
      meta.content = currentUrl;
      document.head.appendChild(meta);
    }
  }, []);

  return (
    <div className="min-h-screen bg-[#080808] text-white flex flex-col">
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <ServicesSection />
        <AddressSection />
      </main>
      <Footer />
      <FloatingWhatsAppButton />
    </div>
  );
}
