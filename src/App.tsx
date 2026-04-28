import React, { useState } from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { RuleProvider } from './context/RuleContext';
import { PainterWrapper, PainterButton } from './components/PainterStyles';
import { ThemeSlotMachine } from './components/ThemeSlotMachine';
import { InterrogationEngine } from './components/InterrogationEngine';
import { AgentChain } from './components/AgentChain';
import { NoteKeeper } from './components/NoteKeeper';
import { Dashboard } from './components/Dashboard';
import { VisualEffects } from './components/VisualEffects';
import { LayoutGrid, ClipboardCheck, Network, StickyNote, Activity, Moon, Sun } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from './lib/utils';

function MainApp() {
  const { language, setLanguage, isDark, toggleDark, theme } = useApp();
  const [activeTab, setActiveTab] = useState('engine');

  const tabs = [
    { id: 'engine', label: language === 'ZH' ? '01 判定引擎' : '01 Engine', icon: ClipboardCheck, color: 'bg-[#0074D9]' },
    { id: 'chain', label: language === 'ZH' ? '02 代理連鎖' : '02 Agent Chain', icon: Network, color: 'bg-[#FF4136]' },
    { id: 'notes', label: language === 'ZH' ? '03 筆記助手' : '03 Note Keeper', icon: StickyNote, color: 'bg-[#FFD700]' },
    { id: 'dashboard', label: language === 'ZH' ? '04 數據儀表' : '04 Dashboard', icon: Activity, color: 'bg-[#B10DC9]' },
  ];

  const isEditorial = theme === 'Editorial';

  return (
    <PainterWrapper>
      <VisualEffects />
      
      <header className={cn(
        "flex flex-col md:flex-row justify-between items-center gap-6 p-8 transition-all duration-500",
        isEditorial ? "bg-white border-b-8 border-black -mx-8 -mt-8 mb-8" : "mb-12"
      )}>
        <div className="flex flex-col">
           <h1 className={cn(
             "font-black uppercase tracking-tighter flex items-center gap-4 transition-all",
             isEditorial ? "text-4xl" : "text-5xl"
           )}>
             <LayoutGrid className={cn(isEditorial ? "w-10 h-10" : "w-12 h-12")} />
             MDMDS
           </h1>
           <p className="text-[10px] font-bold tracking-widest opacity-60 uppercase mt-2">
             Medical Device Modification Decision System
           </p>
        </div>

        <div className="flex items-center gap-4">
           <div className={cn(
             "flex p-1 border transition-all",
             isEditorial ? "border-4 border-black bg-[#FFD700]" : "bg-black/20 rounded-full border-white/10"
           )}>
              <button 
                onClick={() => setLanguage('ZH')}
                className={cn(
                  "px-3 py-1 text-xs font-bold transition-all",
                  isEditorial ? (language === 'ZH' ? 'bg-black text-white' : 'hover:bg-black/10') : (language === 'ZH' ? 'bg-white text-black rounded-full' : 'opacity-40')
                )}
              >ZH</button>
              <button 
                onClick={() => setLanguage('EN')}
                className={cn(
                  "px-3 py-1 text-xs font-bold transition-all",
                  isEditorial ? (language === 'EN' ? 'bg-black text-white' : 'hover:bg-black/10') : (language === 'EN' ? 'bg-white text-black rounded-full' : 'opacity-40')
                )}
              >EN</button>
           </div>
           
           <PainterButton onClick={toggleDark} className={cn(isEditorial ? "w-12 h-12 bg-[#FF4136]" : "rounded-full w-10 h-10 p-0 transform transition-all active:scale-90 flex items-center justify-center")}>
             {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
           </PainterButton>
        </div>
      </header>

      <div className={cn(isEditorial ? "px-0" : "")}>
        <ThemeSlotMachine />
      </div>

      <nav className={cn(
        "flex flex-wrap gap-2 justify-center py-8",
        isEditorial ? "grid grid-cols-1 md:grid-cols-4 gap-0 border-8 border-black -mx-0 bg-black" : ""
      )}>
        {tabs.map(tab => (
          <PainterButton
            key={tab.id}
            active={activeTab === tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={cn(
              "flex items-center gap-2 px-8 py-4 transition-all",
              isEditorial ? cn(
                "rounded-none border-0 text-white font-black h-full justify-start",
                activeTab === tab.id ? tab.color : "bg-white !text-black hover:bg-gray-100"
              ) : "rounded-lg"
            )}
          >
            <tab.icon className="w-5 h-5" />
            {tab.label}
          </PainterButton>
        ))}
      </nav>

      <main className={cn("pb-20", isEditorial ? "px-0" : "")}>
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4 }}
          >
            {activeTab === 'engine' && <InterrogationEngine />}
            {activeTab === 'chain' && <AgentChain />}
            {activeTab === 'notes' && <NoteKeeper />}
            {activeTab === 'dashboard' && <Dashboard />}
          </motion.div>
        </AnimatePresence>
      </main>

      <footer className={cn(
        "text-center py-12 text-xs font-mono transition-all",
        isEditorial ? "bg-black text-white -mx-8 px-8 flex flex-col md:flex-row justify-between items-center" : "opacity-40"
      )}>
        <p>&copy; 2026 MDMDS - TFDA REGULATORY INTELLIGENCE UNIT</p>
        <p className={isEditorial ? "" : "mt-2"}>BUILT WITH GOOGLE AI STUDIO & GEMINI 3 FLASH</p>
      </footer>
    </PainterWrapper>
  );
}

export default function App() {
  return (
    <AppProvider>
      <RuleProvider>
        <MainApp />
      </RuleProvider>
    </AppProvider>
  );
}
