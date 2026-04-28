import React from 'react';
import { useApp } from '../context/AppContext';
import { cn } from '../lib/utils';

const STYLES: Record<string, { bg: string, card: string, accent: string, font: string, border: string, shadow: string }> = {
  'Van Gogh': {
    bg: 'bg-[#0f172a] bg-[radial-gradient(circle_at_50%_50%,rgba(30,58,138,0.3),transparent_70%)]',
    card: 'bg-[#1e293b]/80 backdrop-blur-md border-[#3b82f6]/30',
    accent: 'text-[#fbbf24] border-[#fbbf24]',
    font: 'font-serif',
    border: 'rounded-[2rem] border-2',
    shadow: 'shadow-[0_0_20px_rgba(59,130,246,0.2)]'
  },
  'Mondrian': {
    bg: 'bg-[#f0f0f0] bg-[linear-gradient(90deg,black_2px,transparent_2px),linear-gradient(black_2px,transparent_2px)] bg-[length:100px_100px]',
    card: 'bg-white border-black border-4',
    accent: 'text-red-600 border-yellow-400 bg-blue-600/10',
    font: 'font-sans font-black uppercase',
    border: 'rounded-none border-t-[12px] border-l-[12px]',
    shadow: 'shadow-[10px_10px_0px_0px_rgba(0,0,0,1)]'
  },
  'Hokusai': {
    bg: 'bg-[#f5e6d3] bg-[linear-gradient(to_bottom,#f5e6d3_0%,#312e81_100%)]',
    card: 'bg-white/90 border-[#1e3a8a]',
    accent: 'text-[#1e3a8a] border-[#1e3a8a]',
    font: 'font-serif italic',
    border: 'rounded-lg border-double border-4',
    shadow: 'shadow-lg'
  },
  'Banksy': {
    bg: 'bg-[#1a1a1a] bg-[url("https://www.transparenttextures.com/patterns/concrete-wall.png")]',
    card: 'bg-black/90 border-white border-dashed',
    accent: 'text-[#ec4899] border-[#ec4899]',
    font: 'font-mono uppercase',
    border: 'rounded-none border-2',
    shadow: 'shadow-[0_0_15px_rgba(236,72,153,0.5)]'
  },
  'Kusama': {
    bg: 'bg-yellow-400 bg-[radial-gradient(black_15%,transparent_16%)] bg-[length:40px_40px]',
    card: 'bg-white border-black border-4',
    accent: 'text-black border-black',
    font: 'font-sans font-bold',
    border: 'rounded-full px-12 py-16',
    shadow: 'shadow-[0_0_50px_rgba(0,0,0,0.3)]'
  },
  'Monet': {
    bg: 'bg-[#e0f2fe] bg-[radial-gradient(circle_at_top,rgba(199,210,254,0.5),transparent)]',
    card: 'bg-white/40 backdrop-blur-xl border-white/60',
    accent: 'text-indigo-400 border-indigo-400',
    font: 'font-serif font-light',
    border: 'rounded-[3rem] border-4',
    shadow: 'shadow-2xl shadow-indigo-100'
  },
  'Basquiat': {
    bg: 'bg-[#262626] bg-[url("https://www.transparenttextures.com/patterns/cardboard.png")]',
    card: 'bg-neutral-900 border-yellow-500/50 skew-y-1',
    accent: 'text-yellow-400 border-yellow-400',
    font: 'font-mono font-black italic',
    border: 'rounded-sm border-4 border-t-8',
    shadow: 'shadow-[5px_5px_0px_white]'
  },
  'Lichtenstein': {
    bg: 'bg-[#ffde00] bg-[radial-gradient(#ffffff_10%,transparent_11%)] bg-[length:10px_10px]',
    card: 'bg-white border-black border-[6px]',
    accent: 'text-blue-600 border-black bg-red-500/10',
    font: 'font-sans font-black italic tracking-tighter',
    border: 'rounded-none border-b-[15px]',
    shadow: 'shadow-[15px_15px_0px_rgba(0,0,0,1)]'
  },
  'Dali': {
    bg: 'bg-[#d97706] bg-[radial-gradient(circle_at_bottom,rgba(251,191,36,0.4),transparent)]',
    card: 'bg-white/80 -skew-x-2 border-black/20',
    accent: 'text-black border-black border-b-8',
    font: 'font-serif font-thin italic',
    border: 'rounded-[4rem] border-x-8',
    shadow: 'shadow-[30px_-20px_60px_rgba(0,0,0,0.1)]'
  },
  'Kandinsky': {
    bg: 'bg-[#171717]',
    card: 'bg-[#262626] border-red-500 border-r-[20px] border-b-[10px]',
    accent: 'text-blue-400 border-yellow-400',
    font: 'font-sans font-medium',
    border: 'rounded-none border-t-[5px] border-l-[30px]',
    shadow: 'shadow-[20px_20px_0px_rgba(59,130,246,0.3)]'
  },
  'Rembrandt': {
    bg: 'bg-[#0a0500] bg-[radial-gradient(circle_at_left,rgba(120,53,15,0.4),transparent)]',
    card: 'bg-[#1c1917] border-[#451a03]',
    accent: 'text-[#fbbf24] border-[#fbbf24]',
    font: 'font-serif',
    border: 'rounded-none border-4 outline outline-offset-4 outline-1 outline-[#fbbf24]',
    shadow: 'shadow-inner shadow-[#fbbf24]/10'
  },
  'Picasso': {
    bg: 'bg-[#facc15] bg-[linear-gradient(45deg,#facc15_25%,#e879f9_25%,#e879f9_50%,#facc15_50%,#facc15_75%,#e879f9_75%,#e879f9_100%)] bg-[length:100px_100px]',
    card: 'bg-white border-black border-4 -rotate-1',
    accent: 'text-black border-black',
    font: 'font-sans font-black',
    border: 'rounded-none border-t-[30px] border-r-[10px]',
    shadow: 'shadow-2xl'
  },
  'Haring': {
    bg: 'bg-white bg-[radial-gradient(#000_1px,transparent_1px)] bg-[length:20px_20px]',
    card: 'bg-white border-black border-[12px]',
    accent: 'text-black border-black bg-yellow-400',
    font: 'font-sans font-black uppercase',
    border: 'rounded-[3rem]',
    shadow: 'shadow-[10px_10px_0px_black]'
  },
  'Warhol': {
    bg: 'bg-cyan-400',
    card: 'bg-pink-500 border-yellow-400 border-8 shadow-[20px_20px_0px_#A21CAF]',
    accent: 'text-white border-white',
    font: 'font-sans font-black tracking-widest',
    border: 'rounded-none',
    shadow: 'shadow-none'
  },
  'Matisse': {
    bg: 'bg-[#fefce8] bg-[radial-gradient(circle_at_10%_10%,#ef4444_20px,transparent_20px)]',
    card: 'bg-[#fefce8] border-green-600 border-8',
    accent: 'text-blue-600 border-blue-600',
    font: 'font-serif font-bold',
    border: 'rounded-[100px_40px_100px_40px]',
    shadow: 'shadow-xl'
  },
  'O\'Keeffe': {
    bg: 'bg-pink-50 bg-[radial-gradient(ellipse_at_center,#fce7f3_0%,#fdf2f8_100%)]',
    card: 'bg-white/60 border-pink-200 backdrop-blur-md',
    accent: 'text-pink-600 border-pink-400',
    font: 'font-serif italic',
    border: 'rounded-[120px] border-2',
    shadow: 'shadow-2xl shadow-pink-100'
  },
  'Pollock': {
    bg: 'bg-[#121212] bg-[url("https://www.transparenttextures.com/patterns/black-linen.png")]',
    card: 'bg-black border-white/20',
    accent: 'text-white border-white',
    font: 'font-mono uppercase tracking-tighter',
    border: 'rounded-none border-b-8 border-r-8',
    shadow: 'shadow-[0_0_40px_rgba(255,255,255,0.1)]'
  },
  'Rothko': {
    bg: 'bg-[#450a0a]',
    card: 'bg-[#7f1d1d] border-t-[100px] border-[#991b1b] border-x-[10px] border-b-[50px] border-[#b91c1c]',
    accent: 'text-orange-400 border-orange-400',
    font: 'font-serif',
    border: 'rounded-none',
    shadow: 'shadow-2xl'
  },
  'Giger': {
    bg: 'bg-[#1c1c1c] bg-[conic-gradient(from_0deg_at_50%_0%,#1a1a1a,#000,#1a1a1a)]',
    card: 'bg-[#0a0a0a] border-neutral-800 shadow-[inset_0_0_100px_rgba(0,0,0,1)]',
    accent: 'text-neutral-500 border-neutral-700',
    font: 'font-mono text-xs',
    border: 'rounded-none border-y-2',
    shadow: 'shadow-[0_0_100px_rgba(0,0,0,1)]'
  },
  'Magritte': {
    bg: 'bg-[#8ecae6] bg-[radial-gradient(circle_at_20%_20%,white_50px,transparent_100px)]',
    card: 'bg-white/80 border-sky-400 backdrop-blur-md',
    accent: 'text-sky-900 border-sky-900',
    font: 'font-serif',
    border: 'rounded-xl border-dashed border-4',
    shadow: 'shadow-2xl'
  },
  'Editorial': {
    bg: 'bg-[#F0F0F0]',
    card: 'bg-white border-8 border-[#1A1A1A]',
    accent: 'text-[#1A1A1A] border-[#1A1A1A] hover:bg-[#FFD700]',
    font: 'font-sans font-black uppercase tracking-tighter',
    border: 'rounded-none border-8 border-[#1A1A1A]',
    shadow: 'shadow-[8px_8px_0px_#1A1A1A]'
  }
};

export const PAINTERS = Object.keys(STYLES);

export function PainterWrapper({ children }: { children: React.ReactNode }) {
  const { theme } = useApp();
  const style = STYLES[theme] || STYLES['Van Gogh'];

  return (
    <div className={cn("min-h-screen transition-all duration-700 ease-in-out p-0 md:p-8", style.bg, style.font)}>
      <div className={cn(
        "mx-auto space-y-8 transition-all duration-700",
        theme === 'Editorial' ? "max-w-[1200px] border-8 border-[#1A1A1A] bg-[#F0F0F0] min-h-[90vh] shadow-[12px_12px_0px_#1A1A1A] overflow-hidden" : "max-w-6xl"
      )}>
        <div className={cn(theme === 'Editorial' ? "" : "")}>
           {children}
        </div>
      </div>
    </div>
  );
}

export function PainterCard({ children, className }: { children: React.ReactNode, className?: string }) {
  const { theme } = useApp();
  const style = STYLES[theme] || STYLES['Van Gogh'];

  return (
    <div className={cn(
      "transition-all duration-500 p-6",
      style.card,
      style.border,
      style.shadow,
      className
    )}>
      {children}
    </div>
  );
}

export function PainterButton({ children, onClick, active, className }: { children: React.ReactNode, onClick?: () => void, active?: boolean, className?: string }) {
  const { theme } = useApp();
  const style = STYLES[theme] || STYLES['Van Gogh'];

  return (
    <button
      onClick={onClick}
      className={cn(
        "px-4 py-2 transition-all duration-300 border-2 font-bold cursor-pointer",
        active ? "bg-opacity-100 invert" : "bg-opacity-0 hover:bg-opacity-10",
        style.border.includes('rounded-full') ? 'rounded-full' : style.border.includes('rounded-none') ? 'rounded-none' : 'rounded-lg',
        style.accent,
        className
      )}
    >
      {children}
    </button>
  );
}
