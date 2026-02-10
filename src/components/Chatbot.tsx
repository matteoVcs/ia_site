import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import { MessageCircle, X, Send, Bot } from 'lucide-react';

export default function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      type: 'bot',
      text: 'Welcome to the future of the past. How may I assist your voyage?',
    },
  ]);
  const [input, setInput] = useState('');

  const handleSend = () => {
    if (!input.trim()) return;

    setMessages([...messages, { type: 'user', text: input }]);

    setTimeout(() => {
      const responses = [
        'Our temporal insertion technology ensures 99.9% safety across all eras.',
        'Each journey includes a personal temporal guide and 24/7 extraction capability.',
        'We recommend booking 3-6 months in advance for optimal timeline placement.',
        'All travelers receive comprehensive paradox prevention training before departure.',
      ];

      setMessages((prev) => [
        ...prev,
        {
          type: 'bot',
          text: responses[Math.floor(Math.random() * responses.length)],
        },
      ]);
    }, 1000);

    setInput('');
  };

  return (
    <>
      <motion.button
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-6 right-6 z-40 w-16 h-16 bg-gold rounded-full shadow-2xl flex items-center justify-center text-black hover:bg-[#C5A028] transition-colors"
      >
        {isOpen ? <X className="w-8 h-8" /> : <MessageCircle className="w-8 h-8" />}
      </motion.button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ type: 'spring', damping: 25 }}
            className="fixed bottom-24 right-6 z-40 w-96 h-[500px] glass-effect border border-gold/30 rounded-2xl shadow-2xl overflow-hidden flex flex-col"
          >
            <div className="bg-gold/10 border-b border-gold/30 p-4 flex items-center gap-3">
              <Bot className="w-6 h-6 text-gold" />
              <div>
                <h3 className="font-semibold">The Chronos Assistant</h3>
                <p className="text-xs text-gray-400">Always online, across all timelines</p>
              </div>
            </div>

            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              {messages.map((message, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[80%] p-3 rounded-2xl ${
                      message.type === 'user'
                        ? 'bg-gold text-black'
                        : 'glass-effect border border-gold/20'
                    }`}
                  >
                    <p className="text-sm">{message.text}</p>
                  </div>
                </motion.div>
              ))}
            </div>

            <div className="border-t border-gold/30 p-4">
              <div className="flex gap-2">
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                  placeholder="Ask about your journey..."
                  className="flex-1 bg-white/5 border border-gold/20 rounded-full px-4 py-2 text-sm focus:outline-none focus:border-gold"
                />
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={handleSend}
                  className="bg-gold text-black w-10 h-10 rounded-full flex items-center justify-center hover:bg-[#C5A028] transition-colors"
                >
                  <Send className="w-4 h-4" />
                </motion.button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
