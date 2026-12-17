import React, { useState } from 'react';
import Navbar from './components/Navbar.jsx';
import Footer from './components/Footer.jsx';
import BookingModal from './components/BookingModal.jsx';
import LoginModal from './components/LoginModal.jsx';
import HomePage from './pages/HomePage.jsx';
import AboutPage from './pages/AboutPage.jsx';
import ServicesPage from './pages/ServicesPage.jsx';
import ContactPage from './pages/ContactPage.jsx';

export default function App() {
  const [activePage, setActivePage] = useState('Home');
  const [bookingOpen, setBookingOpen] = useState(false);
  const [bookingService, setBookingService] = useState("Women's Cut & Style");
  const [loginOpen, setLoginOpen] = useState(false);

  const handleNavigate = (page) => {
    setActivePage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenBooking = (serviceName = "Women's Cut & Style") => {
    setBookingService(serviceName);
    setBookingOpen(true);
  };

  return (
    <div className="flex min-h-screen flex-col bg-[#FAF5EE] text-[#2A1812]">
      <Navbar
        activePage={activePage}
        onNavigate={handleNavigate}
        onOpenBooking={handleOpenBooking}
        onOpenLogin={() => setLoginOpen(true)}
      />

      <main className="flex-1">
        {activePage === 'Home' && (
          <HomePage onNavigate={handleNavigate} onOpenBooking={handleOpenBooking} />
        )}
        {activePage === 'About' && <AboutPage onNavigate={handleNavigate} />}
        {activePage === 'Services' && <ServicesPage onOpenBooking={handleOpenBooking} />}
        {activePage === 'Contact' && <ContactPage />}
      </main>

      <Footer />

      <BookingModal
        isOpen={bookingOpen}
        initialService={bookingService}
        onClose={() => setBookingOpen(false)}
      />

      <LoginModal isOpen={loginOpen} onClose={() => setLoginOpen(false)} />
    </div>
  );
}
