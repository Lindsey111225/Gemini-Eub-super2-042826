import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useApp } from '../context/AppContext';
import { GoogleGenAI } from '@google/genai';
import { AgentConfig } from '../types';
import { PainterCard, PainterButton } from './PainterStyles';
import { Bot, Play, Plus, X, ArrowRight, MessageSquare, ShieldCheck, Sparkles } from 'lucide-react';

export function AgentChain() {
  const { language, triggerEffect } = useApp();
  const [agents, setAgents] = useState<AgentConfig[]>([
    { 
      id: '1', 
      name: 'Regulatory Auditor', 
      identity: 'TFDA Expert', 
      model: 'gemini-1.5-flash', 
      prompt: 'Analyze the following medical device specification for compliance with TFDA Appendix 4.',
      maxTokens: 2000 
    }
  ]);
  
  const [isRunning, setIsRunning] = useState(false);
  const [inputText, setInputText] = useState('');

  const addAgent = () => {
    setAgents([...agents, {
      id: Math.random().toString(36).substr(2, 9),
      name: 'New Agent',
      identity: 'Assistant',
      model: 'gemini-1.5-flash',
      prompt: 'Next step logic...',
      maxTokens: 2000
    }]);
  };

  const removeAgent = (id: string) => {
    setAgents(agents.filter(a => a.id !== id));
  };

  const runChain = async () => {
    if (!process.env.GEMINI_API_KEY) {
      alert("Missing GEMINI_API_KEY");
      return;
    }
    
    setIsRunning(true);
    
    // Choose a random effect
    const effects = ['Ripple', 'Glitch', 'Scanline', 'Sparkle', 'Shockwave', 'DataStream'];
    const randomStartEffect = effects[Math.floor(Math.random() * effects.length)];
    triggerEffect(randomStartEffect);
    
    const genAI = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
    let currentOutput = inputText;

    try {
      for (let i = 0; i < agents.length; i++) {
        const agent = agents[i];
        
        // Per-step execution effect
        const stepEffect = effects[Math.floor(Math.random() * effects.length)];
        triggerEffect(stepEffect);
        
        const model = genAI.getGenerativeModel({ model: agent.model });
        
        const prompt = `System Identity: ${agent.identity}\n\nTask: ${agent.prompt}\n\nInput Context: ${currentOutput}`;
        const result = await model.generateContent(prompt);
        currentOutput = result.response.text();
        
        const newAgents = [...agents];
        newAgents[i] = { ...agent, output: currentOutput };
        setAgents(newAgents);
        
        triggerEffect('Sparkle');
      }
    } catch (e) {
      console.error(e);
      alert("Error in chain execution");
    } finally {
      setIsRunning(false);
    }
  };

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-end">
        <div>
          <h2 className="text-4xl font-black">{language === 'ZH' ? 'AI 代理連鎖' : 'AI Agent Chain'}</h2>
          <p className="opacity-60">{language === 'ZH' ? '串聯多個 AI 模型執行複雜流程' : 'Connect multiple AI models for complex workflows'}</p>
        </div>
        <PainterButton onClick={runChain} className="flex items-center gap-2 border-green-500 text-green-500" active={isRunning}>
          <Play className={isRunning ? "animate-pulse" : ""} />
          {language === 'ZH' ? '啟動鏈結' : 'Run Chain'}
        </PainterButton>
      </div>

      <div className="grid grid-cols-1 gap-4">
        <PainterCard>
          <label className="text-sm font-bold uppercase mb-2 block opacity-60">Initial Input</label>
          <textarea
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            className="w-full h-32 bg-transparent border-2 border-current p-4 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder={language === 'ZH' ? '輸入法規文本或產品說明...' : 'Enter regulatory text or product spec...'}
          />
        </PainterCard>

        <div className="flex flex-col gap-4">
          <AnimatePresence>
            {agents.map((agent, index) => (
              <motion.div
                key={agent.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                className="flex flex-col md:flex-row gap-4 items-stretch"
              >
                <div className="flex flex-col items-center justify-center px-4">
                   <div className="w-10 h-10 rounded-full border-2 border-current flex items-center justify-center font-bold">
                     {index + 1}
                   </div>
                   {index < agents.length - 1 && <div className="w-[2px] flex-1 bg-current opacity-20 my-2" />}
                </div>

                <PainterCard className="flex-1 relative group">
                  <button onClick={() => removeAgent(agent.id)} className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
                    <X className="w-5 h-5" />
                  </button>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-4">
                      <div className="flex items-center gap-2">
                        <Bot className="w-5 h-5" />
                        <input
                          value={agent.name}
                          onChange={(e) => {
                            const next = [...agents];
                            next[index].name = e.target.value;
                            setAgents(next);
                          }}
                          className="bg-transparent border-b border-white/20 font-bold focus:border-white focus:outline-none"
                        />
                      </div>
                      
                      <div className="grid grid-cols-2 gap-2 text-xs">
                        <div>
                          <label className="block opacity-60">Identity</label>
                          <input
                            value={agent.identity}
                            onChange={(e) => {
                              const next = [...agents];
                              next[index].identity = e.target.value;
                              setAgents(next);
                            }}
                            className="bg-transparent border-b border-white/20 w-full p-1"
                          />
                        </div>
                        <div>
                          <label className="block opacity-60">Model</label>
                          <select
                            value={agent.model}
                            onChange={(e) => {
                              const next = [...agents];
                              next[index].model = e.target.value;
                              setAgents(next);
                            }}
                            className="bg-transparent border-b border-white/20 w-full p-1"
                          >
                            <option value="gemini-3-flash-preview">Gemini 3 Flash</option>
                            <option value="gemini-3.1-flash-lite-preview">Gemini 3.1 Flash Lite</option>
                            <option value="gemini-2.5-flash">Gemini 2.5 Flash</option>
                            <option value="gemini-1.5-flash">Gemini 1.5 Flash</option>
                          </select>
                        </div>
                      </div>

                      <div>
                        <label className="block text-xs opacity-60 mb-1">Agent Prompt</label>
                        <textarea
                          value={agent.prompt}
                          onChange={(e) => {
                            const next = [...agents];
                            next[index].prompt = e.target.value;
                            setAgents(next);
                          }}
                          className="bg-transparent border border-white/10 w-full h-20 rounded p-2 text-sm focus:outline-none focus:border-white/40"
                        />
                      </div>
                    </div>

                    <div className="bg-black/20 rounded p-4 border border-white/5 flex flex-col">
                      <div className="flex justify-between items-center mb-2">
                        <label className="text-xs font-bold uppercase opacity-60">Output</label>
                        <PainterButton className="text-[10px] py-0 px-2 h-6" onClick={() => {
                          const next = [...agents];
                          next[index].output = '';
                          setAgents(next);
                        }}>CLEAR</PainterButton>
                      </div>
                      <div className="flex-1 text-sm font-mono whitespace-pre-wrap overflow-y-auto max-h-40">
                         {agent.output || 'Waiting for execution...'}
                      </div>
                    </div>
                  </div>
                </PainterCard>
              </motion.div>
            ))}
          </AnimatePresence>

          <div className="flex justify-center py-4">
             <PainterButton onClick={addAgent} className="rounded-full flex items-center gap-2">
               <Plus className="w-5 h-5" />
               Add Agent Step
             </PainterButton>
          </div>
        </div>
      </div>
    </div>
  );
}
