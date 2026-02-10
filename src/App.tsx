import { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Destinations from './components/Destinations';
import Testimonials from './components/Testimonials';
import Chatbot from './components/Chatbot';
import BookingWizard from './components/BookingWizard';
import TimeJumpEffect from './components/TimeJumpEffect';
import Footer from './components/Footer';

function App() {
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [showTimeJump, setShowTimeJump] = useState(false);

  const handleBookingComplete = () => {
    setIsBookingOpen(false);
    setShowTimeJump(true);
  };

  return (
    <div className="min-h-screen relative">
      <Header onBookNow={() => setIsBookingOpen(true)} />
      <Hero onBookNow={() => setIsBookingOpen(true)} />
      <Destinations />
      <Testimonials />
      <Footer />
      <Chatbot />
      <BookingWizard
        isOpen={isBookingOpen}
        onClose={() => setIsBookingOpen(false)}
        onComplete={handleBookingComplete}
      />
      <TimeJumpEffect
        isActive={showTimeJump}
        onComplete={() => setShowTimeJump(false)}
      />
    </div>
  );
}

export default App;
