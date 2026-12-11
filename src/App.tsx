import { lazy, Suspense, useCallback, useEffect, useState } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { SiteConfigProvider } from './context/SiteConfigContext';
import { AnnouncementBar } from './components/AnnouncementBar';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { FloatingInstagramButton } from './components/FloatingInstagramButton';
import { HomePage } from './pages/HomePage';
import type { ServiceId } from './data/siteData';

const ServicesPage = lazy(() =>
  import('./pages/ServicesPage').then((m) => ({ default: m.ServicesPage }))
);
const ServiceDetailPage = lazy(() =>
  import('./pages/ServiceDetailPage').then((m) => ({ default: m.ServiceDetailPage }))
);
const GalleryPage = lazy(() =>
  import('./pages/GalleryPage').then((m) => ({ default: m.GalleryPage }))
);
const ContactPage = lazy(() =>
  import('./pages/ContactPage').then((m) => ({ default: m.ContactPage }))
);
const AboutPage = lazy(() =>
  import('./pages/AboutPage').then((m) => ({ default: m.AboutPage }))
);
const ReviewsPage = lazy(() =>
  import('./pages/ReviewsPage').then((m) => ({ default: m.ReviewsPage }))
);
const FaqPage = lazy(() =>
  import('./pages/FaqPage').then((m) => ({ default: m.FaqPage }))
);
const AdminPage = lazy(() =>
  import('./pages/AdminPage').then((m) => ({ default: m.AdminPage }))
);
const FreeQuotePage = lazy(() =>
  import('./components/FreeQuotePage').then((m) => ({ default: m.FreeQuotePage }))
);
const PrivacyPolicyPage = lazy(() =>
  import('./components/PrivacyPolicyPage').then((m) => ({ default: m.PrivacyPolicyPage }))
);
const TermsConditionsPage = lazy(() =>
  import('./components/TermsConditionsPage').then((m) => ({ default: m.TermsConditionsPage }))
);
const SpecialOfferPopup = lazy(() =>
  import('./components/SpecialOfferPopup').then((m) => ({ default: m.SpecialOfferPopup }))
);
const BookingModal = lazy(() =>
  import('./components/BookingModal').then((m) => ({ default: m.BookingModal }))
);

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname]);

  return null;
}

function PageRouteFallback() {
  return (
    <div
      className="min-h-[60vh] flex items-center justify-center bg-white"
      aria-busy="true"
      aria-label="Loading page content"
    >
      <div className="w-8 h-8 rounded-full border-2 border-blue-700 border-t-transparent animate-spin" />
    </div>
  );
}

export default function App() {
  const [bookingModalOpen, setBookingModalOpen] = useState(false);
  const [selectedServiceId, setSelectedServiceId] = useState<ServiceId>('air-duct-cleaning');

  const handleBookService = useCallback((serviceId: ServiceId) => {
    setSelectedServiceId(serviceId);
    setBookingModalOpen(true);
  }, []);

  const handleCloseBooking = useCallback(() => {
    setBookingModalOpen(false);
  }, []);

  return (
    <SiteConfigProvider>
      <BrowserRouter>
        <ScrollToTop />
        <div className="min-h-screen flex flex-col bg-white text-slate-900">
          <AnnouncementBar />
          <Navbar />

          <main className="flex-1">
            <Suspense fallback={<PageRouteFallback />}>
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
            </Suspense>
          </main>

          <Footer />
          <FloatingInstagramButton />

          <Suspense fallback={null}>
            <SpecialOfferPopup />
            {bookingModalOpen && (
              <BookingModal
                key={selectedServiceId}
                isOpen={bookingModalOpen}
                initialServiceId={selectedServiceId}
                onClose={handleCloseBooking}
              />
            )}
          </Suspense>
        </div>
      </BrowserRouter>
    </SiteConfigProvider>
  );
}
