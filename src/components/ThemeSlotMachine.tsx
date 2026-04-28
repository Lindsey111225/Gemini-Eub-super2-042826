import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useApp } from '../context/AppContext';
import { PAINTERS, PainterButton, PainterCard } from './PainterStyles';
import { Sliders, RefreshCw } from 'lucide-react';

export function ThemeSlotMachine() {
  const { theme, setTheme, triggerEffect } = useApp();
  const [isSpinning, setIsSpinning] = useState(false);

  const spin = () => {
    if (isSpinning) return;
    setIsSpinning(true);
    triggerEffect('Glitch');
    
    let count = 0;
    const interval = setInterval(() => {
      const randomStyle = PAINTERS[Math.floor(Math.random() * PAINTERS.length)];
      setTheme(randomStyle);
      count++;
      if (count > 15) {
        clearInterval(interval);
        setIsSpinning(false);
        triggerEffect('Sparkle');
      }
    }, 100);
  };

  return (
    <PainterCard className="flex items-center justify-between gap-4">
      <div className="flex items-center gap-4">
        <div className="p-3 bg-opacity-20 bg-blue-500 rounded-full">
          <Sliders className="w-6 h-6" />
        </div>
        <div>
          <h3 className="text-xl font-bold">Artistic Persona</h3>
          <p className="text-sm opacity-60">Set the aesthetic lens of the application</p>
        </div>
      </div>
      
      <div className="flex items-center gap-4">
        <AnimatePresence mode="wait">
          <motion.div
            key={theme}
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -20, opacity: 0 }}
            className="text-2xl font-black italic px-4 border-l-4 border-current"
          >
            {theme}
          </motion.div>
        </AnimatePresence>
        
        <PainterButton onClick={spin} className="flex items-center gap-2">
          <RefreshCw className={isSpinning ? "animate-spin" : ""} />
          JACKPOT
        </PainterButton>
      </div>
    </PainterCard>
  );
}
