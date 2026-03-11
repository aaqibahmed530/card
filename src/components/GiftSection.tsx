import React, { useState } from 'react';
import confetti from 'canvas-confetti';
import { motion, AnimatePresence } from 'motion/react';
import { Gift, Heart, Sparkles } from 'lucide-react';

export const GiftSection: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  const handleOpenGift = () => {
    setIsOpen(true);
    
    // Golden stars confetti
    const duration = 5 * 1000;
    const animationEnd = Date.now() + duration;
    const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0 };

    const randomInRange = (min: number, max: number) => Math.random() * (max - min) + min;

    const interval: any = setInterval(function() {
      const timeLeft = animationEnd - Date.now();

      if (timeLeft <= 0) {
        return clearInterval(interval);
      }

      const particleCount = 50 * (timeLeft / duration);
      
      confetti({
        ...defaults,
        particleCount,
        origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 },
        colors: ['#d4af37', '#f9e498', '#ffffff'],
        shapes: ['star']
      });
      confetti({
        ...defaults,
        particleCount,
        origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 },
        colors: ['#d4af37', '#f9e498', '#ffffff'],
        shapes: ['star']
      });
    }, 250);

    // Initial burst
    confetti({
      particleCount: 150,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#d4af37', '#f9e498', '#ffffff'],
      shapes: ['star']
    });
  };

  return (
    <div className="flex flex-col items-center justify-center py-12 px-4">
      <AnimatePresence mode="wait">
        {!isOpen ? (
          <motion.button
            key="gift-button"
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 1.2, opacity: 0 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleOpenGift}
            className="group relative flex flex-col items-center gap-4 cursor-pointer"
          >
            <div className="relative">
              <div className="absolute inset-0 bg-champagne/20 blur-2xl rounded-full group-hover:bg-champagne/40 transition-all duration-500" />
              <div className="relative w-24 h-24 flex items-center justify-center rounded-full border-2 border-champagne/30 bg-forest/50 backdrop-blur-sm group-hover:border-champagne transition-colors duration-500">
                <Gift className="w-10 h-10 text-champagne" />
              </div>
            </div>
            <span className="text-sm uppercase tracking-[0.3em] text-champagne font-medium">
              Open Your Gift
            </span>
          </motion.button>
        ) : (
          <motion.div
            key="gift-content"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center max-w-md"
          >
            <div className="flex justify-center gap-2 mb-6">
              <Sparkles className="w-6 h-6 text-champagne animate-pulse" />
              <Heart className="w-6 h-6 text-champagne fill-champagne animate-bounce" />
              <Sparkles className="w-6 h-6 text-champagne animate-pulse" />
            </div>
            <h3 className="font-serif text-3xl md:text-4xl text-champagne mb-4 italic">
              A Special Wish for You
            </h3>
            <p className="text-cream/80 leading-relaxed text-lg">
              May this Eid bring you as much joy as you bring into my life every single day. 
              You are my most precious gift, Soha.
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
