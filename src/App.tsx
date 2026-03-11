/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { StarryBackground } from './components/StarryBackground';
import { GiftSection } from './components/GiftSection';
import { Moon, Star } from 'lucide-react';

export default function App() {
  return (
    <div className="min-h-screen relative flex flex-col items-center selection:bg-champagne/30 selection:text-cream">
      <StarryBackground />

      {/* Decorative Elements */}
      <div className="absolute top-8 left-8 opacity-20 hidden md:block">
        <Moon className="w-12 h-12 text-champagne" />
      </div>
      <div className="absolute bottom-8 right-8 opacity-20 hidden md:block">
        <Star className="w-8 h-8 text-champagne" />
      </div>

      <main className="flex-1 w-full max-w-4xl mx-auto px-6 flex flex-col items-center justify-center py-20">
        {/* Hero Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
          className="text-center mb-16"
        >
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.5, duration: 1 }}
            className="inline-block mb-6"
          >
            <span className="text-xs uppercase tracking-[0.5em] text-champagne/60 font-semibold">
              Celebrating Love & Faith
            </span>
          </motion.div>
          
          <h1 className="font-serif text-6xl md:text-8xl lg:text-9xl font-bold tracking-tight leading-none">
            <span className="block text-cream/90">Eid Mubarak,</span>
            <span className="text-shimmer italic">Soha</span>
          </h1>
        </motion.div>

        {/* Message Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.8, duration: 1 }}
          className="w-full"
        >
          <div className="glass rounded-[2rem] p-8 md:p-12 relative overflow-hidden group">
            {/* Subtle glow effect */}
            <div className="absolute -top-24 -right-24 w-64 h-64 bg-champagne/10 blur-[100px] rounded-full group-hover:bg-champagne/20 transition-all duration-700" />
            <div className="absolute -bottom-24 -left-24 w-64 h-64 bg-champagne/5 blur-[100px] rounded-full group-hover:bg-champagne/10 transition-all duration-700" />

            <div className="relative z-10 flex flex-col items-center text-center">
              <div className="w-12 h-[1px] bg-champagne/30 mb-8" />
              
              <p className="font-serif text-xl md:text-2xl lg:text-3xl text-cream/90 leading-relaxed italic max-w-2xl">
                "To the woman who makes every moment feel like a celebration. 
                May your Eid be filled with the same grace, beauty, and warmth 
                that you carry in your heart. I am so grateful to have you by my side."
              </p>

              <div className="w-12 h-[1px] bg-champagne/30 mt-8 mb-6" />
              
              <div className="text-sm uppercase tracking-[0.3em] text-champagne/70 font-medium italic">
                With all my love
              </div>
            </div>
          </div>
        </motion.div>

        {/* Gift Section */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 1 }}
          className="mt-12"
        >
          <GiftSection />
        </motion.div>
      </main>

      {/* Footer */}
      <footer className="py-8 text-center opacity-40">
        <p className="text-[10px] uppercase tracking-[0.4em] font-medium">
          Eid-ul-Fitr 2026 • For Soha
        </p>
      </footer>
    </div>
  );
}
