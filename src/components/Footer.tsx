import { motion } from 'framer-motion';
import { Clock, Mail, Twitter, Instagram, Linkedin, Send } from 'lucide-react';
import { useState } from 'react';

export default function Footer() {
  const [email, setEmail] = useState('');

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    setEmail('');
  };

  return (
    <footer className="relative border-t border-gold/20 py-16 px-6">
      <div className="absolute inset-0 gold-gradient opacity-20" />

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid md:grid-cols-4 gap-12 mb-12">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Clock className="w-8 h-8 text-gold" />
              <span className="text-2xl font-bold text-gold">Chronos</span>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">
              Pioneering luxury temporal displacement since 2089. Your past is our present.
            </p>
          </div>

          <div>
            <h3 className="font-semibold text-lg mb-4 text-gold">Destinations</h3>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li>
                <a href="#" className="hover:text-gold transition-colors">
                  Ancient Civilizations
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-gold transition-colors">
                  Renaissance Era
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-gold transition-colors">
                  Prehistoric Adventures
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-gold transition-colors">
                  Industrial Revolution
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-lg mb-4 text-gold">Services</h3>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li>
                <a href="#" className="hover:text-gold transition-colors">
                  Private Charters
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-gold transition-colors">
                  Group Expeditions
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-gold transition-colors">
                  Temporal Insurance
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-gold transition-colors">
                  Paradox Prevention
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-lg mb-4 text-gold">Newsletter</h3>
            <p className="text-gray-400 text-sm mb-4">
              Subscribe for exclusive temporal offers
            </p>
            <form onSubmit={handleSubscribe} className="flex gap-2">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="your@email.com"
                className="flex-1 bg-white/5 border border-gold/20 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-gold"
              />
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                type="submit"
                className="bg-gold text-black w-10 h-10 rounded-lg flex items-center justify-center hover:bg-[#C5A028] transition-colors"
              >
                <Send className="w-4 h-4" />
              </motion.button>
            </form>
          </div>
        </div>

        <div className="flex flex-col md:flex-row items-center justify-between pt-8 border-t border-gold/20">
          <p className="text-gray-400 text-sm mb-4 md:mb-0">
            © 2089 TimeTravel Agency. All temporal rights reserved.
          </p>

          <div className="flex items-center gap-4">
            <motion.a
              whileHover={{ scale: 1.1 }}
              href="#"
              className="text-gray-400 hover:text-gold transition-colors"
            >
              <Twitter className="w-5 h-5" />
            </motion.a>
            <motion.a
              whileHover={{ scale: 1.1 }}
              href="#"
              className="text-gray-400 hover:text-gold transition-colors"
            >
              <Instagram className="w-5 h-5" />
            </motion.a>
            <motion.a
              whileHover={{ scale: 1.1 }}
              href="#"
              className="text-gray-400 hover:text-gold transition-colors"
            >
              <Linkedin className="w-5 h-5" />
            </motion.a>
            <motion.a
              whileHover={{ scale: 1.1 }}
              href="#"
              className="text-gray-400 hover:text-gold transition-colors"
            >
              <Mail className="w-5 h-5" />
            </motion.a>
          </div>
        </div>

        <div className="mt-8 text-center">
          <p className="text-xs text-gray-500">
            <a href="#" className="hover:text-gold transition-colors">
              Privacy Policy
            </a>
            {' • '}
            <a href="#" className="hover:text-gold transition-colors">
              Terms of Service
            </a>
            {' • '}
            <a href="#" className="hover:text-gold transition-colors">
              Temporal Displacement Agreement
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
