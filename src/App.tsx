import { useState } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { EnquiryModal, type EnquiryContext } from './components/EnquiryModal';
import { Footer } from './components/Footer';
import { Navbar } from './components/Navbar';
import { ScrollToTop } from './components/ScrollToTop';
import { WhatsAppFloatingButton } from './components/WhatsAppFloatingButton';
import type { BrandItem } from './data/brands';
import type { ServiceItem } from './data/services';
import { AboutPage } from './pages/AboutPage';
import { BrandDetailPage } from './pages/BrandDetailPage';
import { BrandsPage } from './pages/BrandsPage';
import { CommercialSolutionsPage } from './pages/CommercialSolutionsPage';
import { ComponentsPage } from './pages/ComponentsPage';
import { ContactPage } from './pages/ContactPage';
import { FindYourFilterPage } from './pages/FindYourFilterPage';
import { HomePage } from './pages/HomePage';
import { NotFoundPage, PrivacyPolicyPage, TermsPage } from './pages/LegalPages';
import { ServiceDetailPage } from './pages/ServiceDetailPage';
import { ServicesPage } from './pages/ServicesPage';
import { WaterJournalPage } from './pages/WaterJournalPage';
import { trackConversionEvent } from './services/analytics';

export function App() {
  const [enquiryModalOpen, setEnquiryModalOpen] = useState(false);
  const [enquiryContext, setEnquiryContext] = useState<EnquiryContext | null>(null);

  const handleOpenConsultation = (subject = 'Get a Water Filtration Consultation') => {
    setEnquiryContext({
      subject,
      sourceType: 'consultation',
    });
    setEnquiryModalOpen(true);
  };

  const handleEnquireService = (service: ServiceItem) => {
    trackConversionEvent('service_enquiry_click', { service: service.name });
    setEnquiryContext({
      subject: `Enquiry: ${service.name}`,
      sourceType: 'service',
      preselectedItem: service.name,
    });
    setEnquiryModalOpen(true);
  };

  const handleEnquireBrand = (brand: BrandItem) => {
    trackConversionEvent('brand_enquiry_click', { brand: brand.displayName });
    setEnquiryContext({
      subject: `Brand Guidance: ${brand.displayName}`,
      sourceType: 'brand',
      preselectedItem: brand.displayName,
    });
    setEnquiryModalOpen(true);
  };

  return (
    <BrowserRouter>
      <ScrollToTop />
      <div className="flex min-h-screen flex-col bg-transparent text-[#172B3A]">
        <Navbar onOpenConsultation={handleOpenConsultation} />
        <main className="flex-1">
          <Routes>
            <Route
              path="/"
              element={
                <HomePage
                  onEnquireService={handleEnquireService}
                  onEnquireBrand={handleEnquireBrand}
                  onOpenConsultation={handleOpenConsultation}
                />
              }
            />
            <Route
              path="/about"
              element={<AboutPage onOpenConsultation={handleOpenConsultation} />}
            />
            <Route
              path="/services"
              element={<ServicesPage onEnquireService={handleEnquireService} />}
            />
            <Route
              path="/services/ro-installation"
              element={
                <ServiceDetailPage
                  slug="ro-installation"
                  onEnquireService={handleEnquireService}
                />
              }
            />
            <Route
              path="/services/ro-repair"
              element={
                <ServiceDetailPage slug="ro-repair" onEnquireService={handleEnquireService} />
              }
            />
            <Route
              path="/services/uninstallation-relocation"
              element={
                <ServiceDetailPage
                  slug="uninstallation-relocation"
                  onEnquireService={handleEnquireService}
                />
              }
            />
            <Route
              path="/services/commercial-ro-systems"
              element={
                <ServiceDetailPage
                  slug="commercial-ro-systems"
                  onEnquireService={handleEnquireService}
                />
              }
            />
            <Route
              path="/services/water-softening"
              element={
                <ServiceDetailPage
                  slug="water-softening"
                  onEnquireService={handleEnquireService}
                />
              }
            />
            <Route path="/brands" element={<BrandsPage onEnquireBrand={handleEnquireBrand} />} />
            <Route
              path="/brands/:brandSlug"
              element={<BrandDetailPage onEnquireBrand={handleEnquireBrand} />}
            />
            <Route
              path="/components"
              element={<ComponentsPage onOpenConsultation={handleOpenConsultation} />}
            />
            <Route path="/find-your-filter" element={<FindYourFilterPage />} />
            <Route path="/commercial-solutions" element={<CommercialSolutionsPage />} />
            <Route path="/water-journal" element={<WaterJournalPage />} />
            <Route path="/water-journal/:articleSlug" element={<WaterJournalPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
            <Route path="/terms-and-conditions" element={<TermsPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </main>
        <Footer />
        <WhatsAppFloatingButton />
        <EnquiryModal
          isOpen={enquiryModalOpen}
          onClose={() => setEnquiryModalOpen(false)}
          context={enquiryContext}
        />
      </div>
    </BrowserRouter>
  );
}

export default App;
