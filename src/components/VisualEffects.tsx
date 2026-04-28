import React from 'react';
import { useApp } from '../context/AppContext';
import { motion, AnimatePresence } from 'motion/react';

export function VisualEffects() {
  const { activeEffect } = useApp();

  return (
    <AnimatePresence>
      {activeEffect === 'Ripple' && (
        <motion.div
           initial={{ scale: 0, opacity: 0.5 }}
           animate={{ scale: 4, opacity: 0 }}
           exit={{ opacity: 0 }}
           transition={{ duration: 1.5, ease: "easeOut" }}
           className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 border-4 border-blue-500 rounded-full pointer-events-none z-[100]"
        />
      )}
      
      {activeEffect === 'Glitch' && (
        <motion.div
           initial={{ opacity: 0 }}
           animate={{ opacity: [0, 0.5, 0.2, 0.5, 0] }}
           transition={{ duration: 0.3 }}
           className="fixed inset-0 bg-white mix-blend-difference pointer-events-none z-[100]"
        />
      )}

      {activeEffect === 'Scanline' && (
        <motion.div
           initial={{ top: '-10%' }}
           animate={{ top: '110%' }}
           transition={{ duration: 2, ease: "linear" }}
           className="fixed left-0 right-0 h-1 bg-blue-400 shadow-[0_0_20px_blue] z-[100] pointer-events-none"
        />
      )}

      {activeEffect === 'Sparkle' && (
        <div className="fixed inset-0 pointer-events-none z-[100]">
          {[...Array(20)].map((_, i) => (
             <motion.div
               key={i}
               initial={{ 
                 x: Math.random() * (typeof window !== 'undefined' ? window.innerWidth : 1000), 
                 y: Math.random() * (typeof window !== 'undefined' ? window.innerHeight : 1000),
                 scale: 0,
                 opacity: 1
               }}
               animate={{ 
                 y: '-=100',
                 scale: [0, 1.5, 0],
                 opacity: 0
               }}
               transition={{ duration: 1.5, delay: Math.random() * 0.5 }}
               className="absolute w-2 h-2 bg-yellow-400 rotate-45"
             />
          ))}
        </div>
      )}

      {activeEffect === 'Shockwave' && (
        <motion.div
           initial={{ scale: 0, opacity: 1, borderWidth: '20px' }}
           animate={{ scale: 10, opacity: 0, borderWidth: '0px' }}
           transition={{ duration: 0.8, ease: "easeOut" }}
           className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-40 h-40 border-white rounded-full pointer-events-none z-[100] invert"
        />
      )}

      {activeEffect === 'DataStream' && (
        <div className="fixed inset-0 pointer-events-none z-[100] flex justify-around overflow-hidden">
          {[...Array(10)].map((_, i) => (
            <motion.div
              key={i}
              initial={{ y: '-100%' }}
              animate={{ y: '100%' }}
              transition={{ duration: 1, delay: i * 0.1, repeat: 1 }}
              className="text-green-500 font-mono text-xs opacity-20"
              style={{ writingMode: 'vertical-rl' }}
            >
              {Array(20).fill(0).map(() => Math.floor(Math.random() * 2)).join('')}
            </motion.div>
          ))}
        </div>
      )}
    </AnimatePresence>
  );
}
