import { useEffect, useState } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { MotionConfig } from 'motion/react';
import { SiteConfigProvider } from './context/SiteConfigContext';
import { AnnouncementBar } from './components/AnnouncementBar';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { FloatingInstagramButton } from './components/FloatingInstagramButton';
import { SpecialOfferPopup } from './components/SpecialOfferPopup';
import { BookingModal } from './components/BookingModal';
import { FreeQuotePage } from './components/FreeQuotePage';
import { PrivacyPolicyPage } from './components/PrivacyPolicyPage';
import { TermsConditionsPage } from './components/TermsConditionsPage';
import { HomePage } from './pages/HomePage';
import { ServicesPage } from './pages/ServicesPage';
import { ServiceDetailPage } from './pages/ServiceDetailPage';
import { GalleryPage } from './pages/GalleryPage';
import { ContactPage } from './pages/ContactPage';
import { AboutPage } from './pages/AboutPage';
import { ReviewsPage } from './pages/ReviewsPage';
import { FaqPage } from './pages/FaqPage';
import { AdminPage } from './pages/AdminPage';
import type { ServiceId } from './data/siteData';

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname]);

  return null;
}

export default function App() {
  const [bookingModalOpen, setBookingModalOpen] = useState(false);
  const [selectedServiceId, setSelectedServiceId] = useState<ServiceId>('air-duct-cleaning');

  const handleBookService = (serviceId: ServiceId) => {
    setSelectedServiceId(serviceId);
    setBookingModalOpen(true);
  };

  return (
    <SiteConfigProvider>
      <BrowserRouter>
        <MotionConfig reducedMotion="user">
          <ScrollToTop />
          <div className="min-h-screen flex flex-col bg-white text-slate-900">
            <AnnouncementBar />
            <Navbar />

            <main className="flex-1">
              <Routes>
                <Route path="/" element={<HomePage onBookService={handleBookService} />} />
                <Route path="/about" element={<AboutPage />} />
                <Route
                  path="/services"
                  element={<ServicesPage onBookService={handleBookService} />}
                />
                <Route
                  path="/services/air-duct-cleaning"
                  element={
                    <ServiceDetailPage
                      serviceId="air-duct-cleaning"
                      onBookService={handleBookService}
                    />
                  }
                />
                <Route
                  path="/services/dryer-vent-cleaning"
                  element={
                    <ServiceDetailPage
                      serviceId="dryer-vent-cleaning"
                      onBookService={handleBookService}
                    />
                  }
                />
                <Route
                  path="/services/chimney-cleaning"
                  element={
                    <ServiceDetailPage
                      serviceId="chimney-cleaning"
                      onBookService={handleBookService}
                    />
                  }
                />
                <Route
                  path="/services/hvac-cleaning"
                  element={
                    <ServiceDetailPage
                      serviceId="hvac-cleaning"
                      onBookService={handleBookService}
                    />
                  }
                />
                <Route path="/gallery" element={<GalleryPage />} />
                <Route path="/contact" element={<ContactPage />} />
                <Route path="/reviews" element={<ReviewsPage />} />
                <Route path="/faq" element={<FaqPage />} />
                <Route path="/free-quote" element={<FreeQuotePage />} />
                <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
                <Route path="/terms" element={<TermsConditionsPage />} />
                <Route path="/terms-and-conditions" element={<Navigate to="/terms" replace />} />
                <Route path="/admin" element={<AdminPage />} />
                <Route path="*" element={<Navigate to="/" replace />} />
              </Routes>
            </main>

            <Footer />
            <FloatingInstagramButton />
            <SpecialOfferPopup />

            <BookingModal
              key={selectedServiceId}
              isOpen={bookingModalOpen}
              initialServiceId={selectedServiceId}
              onClose={() => setBookingModalOpen(false)}
            />
          </div>
        </MotionConfig>
      </BrowserRouter>
    </SiteConfigProvider>
  );
}
