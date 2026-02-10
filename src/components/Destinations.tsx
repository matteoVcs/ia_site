import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import { X, MapPin, Thermometer, Shield, Landmark } from 'lucide-react';

interface Destination {
  id: string;
  title: string;
  subtitle: string;
  image: string;
  climate: string;
  safety: string;
  landmarks: string[];
}

const destinations: Destination[] = [
  {
    id: 'paris-1889',
    title: 'Paris 1889',
    subtitle: 'The Belle Époque Splendor',
    image: 'https://images.unsplash.com/photo-1511739001486-6bfe10ce785f?w=800&q=80',
    climate: 'Mild spring, 15-20°C. Perfect for strolling along the Seine.',
    safety: 'Maximum security protocols. Temporal shielding active. Zero interference risk.',
    landmarks: [
      "Eiffel Tower Grand Opening Ceremony",
      "Moulin Rouge in its heyday",
      "World's Fair Exposition Universelle",
      "Private tour of Gustave Eiffel's workshop"
    ]
  },
  {
    id: 'cretaceous',
    title: 'Cretaceous Period',
    subtitle: 'The Dawn of Giants',
    image: 'https://images.unsplash.com/photo-1548481958-7d3e8eed2fb6?w=800&q=80',
    climate: 'Tropical, 25-35°C. Humid with occasional volcanic activity.',
    safety: 'Military-grade temporal barriers. Predator-proof observation pods. 24/7 extraction team.',
    landmarks: [
      'T-Rex dawn feeding ritual',
      'Triceratops migration routes',
      'Pteranodon nesting cliffs',
      'Ancient rainforest canopy walks'
    ]
  },
  {
    id: 'florence-1504',
    title: 'Florence 1504',
    subtitle: 'The Renaissance Masterpiece',
    image: 'https://images.unsplash.com/photo-1541384376-a5c9217c6b14?w=800&q=80',
    climate: 'Mediterranean summer, 22-28°C. Clear skies, gentle Tuscan breeze.',
    safety: 'Stealth temporal insertion. Cultural contamination safeguards in place.',
    landmarks: [
      "Leonardo da Vinci's studio visit",
      "Michelangelo sculpting David",
      "Medici Palace private banquet",
      "Renaissance art markets"
    ]
  }
];

export default function Destinations() {
  const [selectedDestination, setSelectedDestination] = useState<Destination | null>(null);

  return (
    <section id="destinations" className="py-24 px-6 relative">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Curated <span className="text-gold">Temporal</span> Destinations
          </h2>
          <p className="text-gray-400 text-lg">
            Each journey meticulously crafted for the discerning time traveler
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {destinations.map((destination, index) => (
            <motion.div
              key={destination.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              whileHover={{ scale: 1.05 }}
              className="group cursor-pointer"
            >
              <div className="glass-effect border border-gold/20 rounded-2xl overflow-hidden">
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={destination.image}
                    alt={destination.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4">
                    <h3 className="text-2xl font-bold text-gold mb-1">{destination.title}</h3>
                    <p className="text-gray-300 text-sm">{destination.subtitle}</p>
                  </div>
                </div>

                <div className="p-6">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setSelectedDestination(destination)}
                    className="w-full bg-gold/10 border border-gold text-gold px-6 py-3 rounded-full font-semibold hover:bg-gold hover:text-black transition-colors"
                  >
                    Explore Timeline
                  </motion.button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {selectedDestination && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedDestination(null)}
              className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50"
            />

            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 30 }}
              className="fixed top-0 right-0 bottom-0 w-full md:w-2/3 lg:w-1/2 bg-[#0a0a0a] border-l border-gold/30 z-50 overflow-y-auto"
            >
              <div className="p-8">
                <div className="flex items-start justify-between mb-8">
                  <div>
                    <h2 className="text-4xl font-bold text-gold mb-2">{selectedDestination.title}</h2>
                    <p className="text-gray-400 text-lg">{selectedDestination.subtitle}</p>
                  </div>
                  <button
                    onClick={() => setSelectedDestination(null)}
                    className="text-gold hover:text-white transition-colors"
                  >
                    <X className="w-8 h-8" />
                  </button>
                </div>

                <img
                  src={selectedDestination.image}
                  alt={selectedDestination.title}
                  className="w-full h-64 object-cover rounded-xl mb-8"
                />

                <div className="space-y-8">
                  <div className="glass-effect border border-gold/20 rounded-xl p-6">
                    <div className="flex items-center gap-3 mb-4">
                      <Thermometer className="w-6 h-6 text-gold" />
                      <h3 className="text-xl font-semibold">Climate Conditions</h3>
                    </div>
                    <p className="text-gray-300">{selectedDestination.climate}</p>
                  </div>

                  <div className="glass-effect border border-gold/20 rounded-xl p-6">
                    <div className="flex items-center gap-3 mb-4">
                      <Shield className="w-6 h-6 text-gold" />
                      <h3 className="text-xl font-semibold">Safety Protocols</h3>
                    </div>
                    <p className="text-gray-300">{selectedDestination.safety}</p>
                  </div>

                  <div className="glass-effect border border-gold/20 rounded-xl p-6">
                    <div className="flex items-center gap-3 mb-4">
                      <Landmark className="w-6 h-6 text-gold" />
                      <h3 className="text-xl font-semibold">Must-See Landmarks</h3>
                    </div>
                    <ul className="space-y-3">
                      {selectedDestination.landmarks.map((landmark, index) => (
                        <li key={index} className="flex items-start gap-3">
                          <MapPin className="w-5 h-5 text-gold flex-shrink-0 mt-0.5" />
                          <span className="text-gray-300">{landmark}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </section>
  );
}
