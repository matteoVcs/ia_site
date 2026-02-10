import { motion } from 'framer-motion';
import { Clock } from 'lucide-react';

interface HeaderProps {
  onBookNow: () => void;
}

export default function Header({ onBookNow }: HeaderProps) {
  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className="fixed top-0 left-0 right-0 z-50 glass-effect border-b border-gold/20"
    >
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Clock className="w-8 h-8 text-gold" />
          <span className="text-2xl font-bold text-gold">Chronos</span>
        </div>

        <nav className="hidden md:flex items-center gap-8">
          <a href="#destinations" className="text-gray-300 hover:text-gold transition-colors">
            Destinations
          </a>
          <a href="#testimonials" className="text-gray-300 hover:text-gold transition-colors">
            Testimonials
          </a>
          <a href="#concierge" className="text-gray-300 hover:text-gold transition-colors">
            Concierge
          </a>
        </nav>

        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={onBookNow}
          className="bg-gold text-black px-6 py-2 rounded-full font-semibold hover:bg-[#C5A028] transition-colors"
        >
          Book Now
        </motion.button>
      </div>
    </motion.header>
  );
}
