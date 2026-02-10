import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import { X, ChevronRight, ChevronLeft, Calendar, Users, CreditCard } from 'lucide-react';

interface BookingWizardProps {
  isOpen: boolean;
  onClose: () => void;
  onComplete: () => void;
}

const eras = [
  {
    id: 'paris-1889',
    name: 'Paris 1889',
    subtitle: 'Belle Époque',
    image: 'https://images.unsplash.com/photo-1511739001486-6bfe10ce785f?w=400&q=80',
  },
  {
    id: 'cretaceous',
    name: 'Cretaceous Period',
    subtitle: 'Age of Dinosaurs',
    image: 'https://images.unsplash.com/photo-1548481958-7d3e8eed2fb6?w=400&q=80',
  },
  {
    id: 'florence-1504',
    name: 'Florence 1504',
    subtitle: 'Renaissance Peak',
    image: 'https://images.unsplash.com/photo-1541384376-a5c9217c6b14?w=400&q=80',
  },
];

export default function BookingWizard({ isOpen, onClose, onComplete }: BookingWizardProps) {
  const [step, setStep] = useState(1);
  const [selectedEra, setSelectedEra] = useState('');
  const [date, setDate] = useState('');
  const [travelers, setTravelers] = useState(1);

  const handleNext = () => {
    if (step < 3) setStep(step + 1);
  };

  const handleBack = () => {
    if (step > 1) setStep(step - 1);
  };

  const handleConfirm = () => {
    onComplete();
    setStep(1);
    setSelectedEra('');
    setDate('');
    setTravelers(1);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ type: 'spring', damping: 25 }}
            className="fixed inset-4 md:inset-auto md:top-1/2 md:left-1/2 md:-translate-x-1/2 md:-translate-y-1/2 md:w-full md:max-w-3xl glass-effect border border-gold/30 rounded-2xl z-50 overflow-hidden"
          >
            <div className="flex items-center justify-between p-6 border-b border-gold/30">
              <div>
                <h2 className="text-2xl font-bold text-gold">Book Your Journey</h2>
                <p className="text-gray-400 text-sm">Step {step} of 3</p>
              </div>
              <button
                onClick={onClose}
                className="text-gold hover:text-white transition-colors"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="p-6 min-h-[400px]">
              {step === 1 && (
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                >
                  <h3 className="text-xl font-semibold mb-6">Select Your Era</h3>
                  <div className="grid md:grid-cols-3 gap-4">
                    {eras.map((era) => (
                      <motion.div
                        key={era.id}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => setSelectedEra(era.id)}
                        className={`cursor-pointer rounded-xl overflow-hidden border-2 transition-colors ${
                          selectedEra === era.id
                            ? 'border-gold'
                            : 'border-gold/20 hover:border-gold/50'
                        }`}
                      >
                        <img
                          src={era.image}
                          alt={era.name}
                          className="w-full h-32 object-cover"
                        />
                        <div className="p-4 glass-effect">
                          <h4 className="font-semibold">{era.name}</h4>
                          <p className="text-sm text-gray-400">{era.subtitle}</p>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </motion.div>
              )}

              {step === 2 && (
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-6"
                >
                  <h3 className="text-xl font-semibold mb-6">Temporal Details</h3>

                  <div>
                    <label className="flex items-center gap-2 text-sm text-gray-400 mb-2">
                      <Calendar className="w-4 h-4" />
                      Preferred Insertion Date
                    </label>
                    <input
                      type="date"
                      value={date}
                      onChange={(e) => setDate(e.target.value)}
                      className="w-full bg-white/5 border border-gold/20 rounded-lg px-4 py-3 focus:outline-none focus:border-gold"
                    />
                  </div>

                  <div>
                    <label className="flex items-center gap-2 text-sm text-gray-400 mb-2">
                      <Users className="w-4 h-4" />
                      Number of Travelers
                    </label>
                    <input
                      type="number"
                      min="1"
                      max="10"
                      value={travelers}
                      onChange={(e) => setTravelers(parseInt(e.target.value))}
                      className="w-full bg-white/5 border border-gold/20 rounded-lg px-4 py-3 focus:outline-none focus:border-gold"
                    />
                  </div>

                  <div className="glass-effect border border-gold/20 rounded-xl p-4">
                    <h4 className="font-semibold mb-2">Journey Summary</h4>
                    <p className="text-gray-400 text-sm">
                      {eras.find((e) => e.id === selectedEra)?.name} • {travelers} traveler
                      {travelers > 1 ? 's' : ''} • {date || 'Date not selected'}
                    </p>
                  </div>
                </motion.div>
              )}

              {step === 3 && (
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-6"
                >
                  <h3 className="text-xl font-semibold mb-6">Payment & Confirmation</h3>

                  <div>
                    <label className="flex items-center gap-2 text-sm text-gray-400 mb-2">
                      <CreditCard className="w-4 h-4" />
                      Temporal Credits
                    </label>
                    <input
                      type="text"
                      placeholder="XXXX-XXXX-XXXX-XXXX"
                      className="w-full bg-white/5 border border-gold/20 rounded-lg px-4 py-3 focus:outline-none focus:border-gold"
                    />
                  </div>

                  <div className="glass-effect border border-gold/20 rounded-xl p-6">
                    <div className="flex items-center justify-between mb-4">
                      <span className="text-gray-400">Journey Cost</span>
                      <span className="text-xl font-bold text-gold">
                        {travelers * 50000} TC
                      </span>
                    </div>
                    <div className="flex items-center justify-between mb-4">
                      <span className="text-gray-400">Temporal Insurance</span>
                      <span className="text-lg">5000 TC</span>
                    </div>
                    <div className="border-t border-gold/30 pt-4 flex items-center justify-between">
                      <span className="font-semibold">Total</span>
                      <span className="text-2xl font-bold text-gold">
                        {travelers * 50000 + 5000} TC
                      </span>
                    </div>
                  </div>

                  <p className="text-xs text-gray-400">
                    By confirming, you agree to our Temporal Displacement Terms and Paradox Prevention Protocol.
                  </p>
                </motion.div>
              )}
            </div>

            <div className="flex items-center justify-between p-6 border-t border-gold/30">
              {step > 1 && (
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={handleBack}
                  className="flex items-center gap-2 text-gold hover:text-white transition-colors"
                >
                  <ChevronLeft className="w-5 h-5" />
                  Back
                </motion.button>
              )}

              <div className="flex-1" />

              {step < 3 ? (
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={handleNext}
                  disabled={step === 1 && !selectedEra}
                  className="flex items-center gap-2 bg-gold text-black px-6 py-2 rounded-full font-semibold hover:bg-[#C5A028] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Next
                  <ChevronRight className="w-5 h-5" />
                </motion.button>
              ) : (
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={handleConfirm}
                  className="bg-gold text-black px-8 py-2 rounded-full font-semibold hover:bg-[#C5A028] transition-colors"
                >
                  Confirm Booking
                </motion.button>
              )}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
