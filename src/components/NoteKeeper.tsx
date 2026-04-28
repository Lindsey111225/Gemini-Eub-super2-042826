import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { PainterCard, PainterButton } from './PainterStyles';
import { List, FileText, Zap, Search, Languages, Type, Layout, ShieldCheck, Quote } from 'lucide-react';
import { GoogleGenAI } from '@google/genai';
import ReactMarkdown from 'react-markdown';

export function NoteKeeper() {
  const { language, triggerEffect } = useApp();
  const [content, setContent] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [selectedModel, setSelectedModel] = useState('gemini-3-flash-preview');
  const [customPrompt, setCustomPrompt] = useState('');

  const applyMagic = async (type: string) => {
    if (!process.env.GEMINI_API_KEY) return;
    setIsProcessing(true);
    
    // Choose a random effect from 6 options
    const effects = ['Ripple', 'Glitch', 'Scanline', 'Sparkle', 'Shockwave', 'DataStream'];
    const randomEffect = effects[Math.floor(Math.random() * effects.length)];
    triggerEffect(randomEffect);
    
    const genAI = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
    const model = genAI.getGenerativeModel({ model: selectedModel });
    
    let basePrompt = '';
    switch(type) {
      case 'format': basePrompt = 'Format this regulatory text into clean Markdown with headers and bullet points.'; break;
      case 'summary': basePrompt = 'Provide a 3-point executive summary of this regulatory text.'; break;
      case 'keywords': basePrompt = 'Identify key medical device regulatory terms and list them.'; break;
      case 'audit': basePrompt = 'Act as a TFDA auditor. Identify potential missing documents or risks in this description.'; break;
      case 'translate': basePrompt = language === 'ZH' ? 'Translate this to English (Med-tech quality).' : '翻譯成專業的繁體中文醫材術語。'; break;
    }

    const finalPrompt = customPrompt ? `${customPrompt}\n\nTask: ${basePrompt}` : basePrompt;

    try {
      const result = await model.generateContent(`${finalPrompt}\n\nContent: ${content}`);
      setContent(result.response.text());
      triggerEffect('Sparkle');
    } catch (e) {
      console.error(e);
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
      <div className="md:col-span-2 space-y-4">
        <PainterCard className="h-[650px] flex flex-col p-0 overflow-hidden">
           <div className="flex items-center gap-2 px-4 py-3 border-b border-white/10 bg-black/20">
              <FileText className="w-5 h-5" />
              <span className="font-bold uppercase tracking-wider text-sm">Regulatory Draft Pad</span>
           </div>
           <textarea
             value={content}
             onChange={(e) => setContent(e.target.value)}
             className="flex-1 bg-transparent p-6 focus:outline-none resize-none font-mono text-sm"
             placeholder={language === 'ZH' ? '在此處輸入或貼上說明內容...' : 'Paste or type descriptions here...'}
           />
        </PainterCard>
      </div>

      <div className="md:col-span-2 space-y-6">
        <PainterCard className="space-y-4">
          <h3 className="text-xl font-black uppercase tracking-tight">{language === 'ZH' ? '模型與提示詞設定' : 'Model & Prompt Settings'}</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="text-[10px] font-black uppercase opacity-60">LLM Model</label>
              <select 
                value={selectedModel}
                onChange={(e) => setSelectedModel(e.target.value)}
                className="w-full bg-black/20 border-2 border-black p-2 mt-1 text-sm font-bold uppercase"
              >
                <option value="gemini-3-flash-preview">Gemini 3 Flash</option>
                <option value="gemini-3.1-flash-lite-preview">Gemini 3.1 Flash Lite</option>
                <option value="gemini-2.5-flash">Gemini 2.5 Flash</option>
                <option value="gemini-1.5-flash">Gemini 1.5 Flash</option>
              </select>
            </div>
            <div>
              <label className="text-[10px] font-black uppercase opacity-60">Custom Pre-prompt</label>
              <input 
                type="text"
                value={customPrompt}
                onChange={(e) => setCustomPrompt(e.target.value)}
                placeholder="e.g. Always use ISO styles..."
                className="w-full bg-black/20 border-2 border-black p-2 mt-1 text-sm"
              />
            </div>
          </div>
        </PainterCard>

        <h3 className="text-2xl font-black">{language === 'ZH' ? 'AI 魔法' : 'AI Magics'}</h3>
        <div className="grid grid-cols-2 gap-2">
           <PainterButton onClick={() => applyMagic('format')} className="flex items-center gap-3 py-4 text-xs">
             <Layout className="w-5 h-5 flex-shrink-0" />
             {language === 'ZH' ? '自動格式化' : 'Formatting'}
           </PainterButton>
           <PainterButton onClick={() => applyMagic('summary')} className="flex items-center gap-3 py-4 text-xs">
             <Quote className="w-5 h-5 flex-shrink-0" />
             {language === 'ZH' ? '智能摘要' : 'Summary'}
           </PainterButton>
           <PainterButton onClick={() => applyMagic('keywords')} className="flex items-center gap-3 py-4 text-xs">
             <Search className="w-5 h-5 flex-shrink-0" />
             {language === 'ZH' ? '關鍵字萃取' : 'Keywords'}
           </PainterButton>
           <PainterButton onClick={() => applyMagic('audit')} className="flex items-center gap-3 py-4 text-xs">
             <ShieldCheck className="w-5 h-5 flex-shrink-0" />
             {language === 'ZH' ? '法規預審查' : 'Regulatory Audit'}
           </PainterButton>
           <PainterButton onClick={() => applyMagic('translate')} className="flex items-center gap-3 py-4 text-xs col-span-2">
             <Languages className="w-5 h-5 flex-shrink-0" />
             {language === 'ZH' ? '專業技術翻譯' : 'Technical Translation'}
           </PainterButton>
        </div>

        <PainterCard className="bg-black/40 text-xs">
           <h4 className="font-bold mb-2 flex items-center gap-1">
             <Zap className="w-3 h-3 text-yellow-400" />
             AI PREVIEW
           </h4>
           <div className="max-h-40 overflow-y-auto opacity-80 prose prose-invert prose-xs">
             <ReactMarkdown>{content}</ReactMarkdown>
           </div>
        </PainterCard>
      </div>
    </div>
  );
}
