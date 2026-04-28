import React, { useState, useEffect } from 'react';
import { useRules } from '../context/RuleContext';
import { useApp } from '../context/AppContext';
import { RiskClass, Origin, ApplicationType, DocumentResult } from '../types';
import { PainterCard, PainterButton } from './PainterStyles';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronRight, ChevronLeft, CheckCircle, FileText, Download, Upload } from 'lucide-react';
import { cn } from '../lib/utils';

export function InterrogationEngine() {
  const { rules, exportRules, importRules } = useRules();
  const { language, triggerEffect, theme } = useApp();
  
  const [step, setStep] = useState(0);
  const [facts, setFacts] = useState<Record<string, any>>({});
  const [results, setResults] = useState<DocumentResult[]>([]);

  const questions = [
    {
      id: 'origin',
      label: language === 'ZH' ? '產品來源' : 'Product Origin',
      options: [
        { value: Origin.DOMESTIC, label: language === 'ZH' ? '國產' : 'Domestic' },
        { value: Origin.IMPORT, label: language === 'ZH' ? '輸入' : 'Import' }
      ]
    },
    {
      id: 'risk',
      label: language === 'ZH' ? '風險分級' : 'Risk Classification',
      options: [
        { value: RiskClass.CLASS_1, label: 'Class I' },
        { value: RiskClass.CLASS_2, label: 'Class II' },
        { value: RiskClass.CLASS_3, label: 'Class III' }
      ]
    },
    {
      id: 'type',
      label: language === 'ZH' ? '申請類別' : 'Application Type',
      options: [
        { value: ApplicationType.STANDARD, label: language === 'ZH' ? '一般標準案' : 'Standard' },
        { value: ApplicationType.DIFF_NAME, label: language === 'ZH' ? '同一產品不同品名' : 'Different Name' },
        { value: ApplicationType.EXPORT_ONLY, label: language === 'ZH' ? '專供外銷' : 'Export Only' }
      ]
    },
    {
      id: 'attributes',
      label: language === 'ZH' ? '特殊屬性' : 'Special Attributes',
      multi: true,
      options: [
        { value: 'isRadiation', label: language === 'ZH' ? '含游離輻射' : 'Radiation' },
        { value: 'isChinaOrigin', label: language === 'ZH' ? '中國產地' : 'China Origin' },
        { value: 'isAnimalTissue', label: language === 'ZH' ? '含動物組織' : 'Animal Tissue' },
        { value: 'isSimplified721', label: language === 'ZH' ? '二級簡化(721)' : '721 Simplified' },
        { value: 'isSamd', label: language === 'ZH' ? '軟體醫材(SaMD)' : 'SaMD' }
      ]
    }
  ];

  const handleSelect = (val: any) => {
    const q = questions[step];
    if (q.multi) {
      const current = facts[q.id] || [];
      const next = current.includes(val) ? current.filter((v:any) => v !== val) : [...current, val];
      setFacts({ ...facts, [q.id]: next });
    } else {
      setFacts({ ...facts, [q.id]: val });
      if (step < questions.length - 1) setStep(step + 1);
    }
  };

  useEffect(() => {
    if (step === questions.length - 1 && facts.type) {
      calculateResults();
    }
  }, [facts, step]);

  const calculateResults = () => {
    let finalDocs: Record<string, string> = {
      "D1": "╳", "D2": "╳", "D3": "╳", "D4": "╳", "D5": "╳", "D6": "╳", "D7": "╳", "D8": "╳", 
      "D9": "╳", "D10": "╳", "D11": "╳", "D12": "╳", "D13": "╳", "D14": "╳", "D15": "╳", "D16": "╳"
    };

    // 1. Find Scenario
    const scenario = rules.scenarios.find(s => {
      const matchOrigin = !s.conditions.origin || s.conditions.origin === facts.origin;
      const matchRisk = !s.conditions.risk || s.conditions.risk === facts.risk;
      const matchType = !s.conditions.type || s.conditions.type === facts.type;
      return matchOrigin && matchRisk && matchType;
    });

    if (scenario) {
      Object.assign(finalDocs, scenario.docRequirements);
    }

    // 2. Apply Overrides
    const attributes = facts.attributes || [];
    attributes.forEach((attr: string) => {
      const override = rules.attributeOverrides[attr];
      if (override) {
        Object.entries(override).forEach(([d, status]) => {
          finalDocs[d] = status;
        });
      }
    });

    const docList: DocumentResult[] = Object.entries(rules.baseDocs).map(([id, name]) => ({
      id,
      name,
      status: (finalDocs[id] || '╳') as any
    }));

    setResults(docList);
    triggerEffect('Ripple');
  };

  const currentQ = questions[step];

  const isEditorial = theme === 'Editorial';

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
      <PainterCard className={cn("relative overflow-hidden", isEditorial ? "p-8" : "p-6")}>
        {isEditorial && (
          <div className="absolute -top-4 -left-4 bg-[#FF4136] text-white px-3 py-1 font-black italic z-10">
            ENGINE V4.2
          </div>
        )}
        <div className="flex justify-between items-center mb-12">
          <h2 className="text-4xl font-black">{language === 'ZH' ? '判定引擎' : 'Decision Engine'}</h2>
          <div className="flex gap-4">
            <label className="cursor-pointer">
               <Upload className="w-6 h-6 opacity-60 hover:opacity-100" />
               <input type="file" className="hidden" onChange={(e) => e.target.files && importRules(e.target.files[0])} />
            </label>
            <Download className="w-6 h-6 opacity-60 hover:opacity-100 cursor-pointer" onClick={exportRules} />
          </div>
        </div>

        <div className="space-y-8">
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest opacity-60">
              <span>Step {step + 1} of {questions.length}</span>
              <div className="flex-1 h-[4px] bg-black/10 overflow-hidden">
                 <motion.div 
                   className="h-full bg-black"
                   initial={{ width: 0 }}
                   animate={{ width: `${((step + 1) / questions.length) * 100}%` }}
                 />
              </div>
            </div>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={step}
              initial={{ x: 20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: -20, opacity: 0 }}
              className="space-y-4"
            >
              <h3 className="text-2xl font-black uppercase tracking-tight">{currentQ.label}</h3>
              <div className="grid grid-cols-1 gap-3">
                {currentQ.options.map(opt => (
                  <PainterButton
                    key={opt.value}
                    active={currentQ.multi ? facts[currentQ.id]?.includes(opt.value) : facts[currentQ.id] === opt.value}
                    onClick={() => handleSelect(opt.value)}
                    className={cn(
                      "text-left py-5 px-8 justify-start h-auto text-lg",
                      isEditorial && (currentQ.multi ? facts[currentQ.id]?.includes(opt.value) : facts[currentQ.id] === opt.value) ? "bg-[#FFD700] ring-4 ring-black" : ""
                    )}
                  >
                    <div className="flex items-center justify-between w-full">
                       <span className="font-bold">{opt.label}</span>
                       { (currentQ.multi ? facts[currentQ.id]?.includes(opt.value) : facts[currentQ.id] === opt.value) && <CheckCircle className="w-6 h-6" /> }
                    </div>
                  </PainterButton>
                ))}
              </div>
            </motion.div>
          </AnimatePresence>

          <div className="flex justify-between pt-8 border-t-4 border-black/5">
            <PainterButton onClick={() => setStep(Math.max(0, step - 1))} className={step === 0 ? "invisible" : ""}>
               <ChevronLeft className="w-8 h-8" />
            </PainterButton>
            { (step < questions.length - 1) && (
              <PainterButton 
                onClick={() => setStep(step + 1)}
                className={cn(
                  "flex items-center gap-2 px-8",
                  !facts[currentQ.id] ? "opacity-30 pointer-events-none" : ""
                )}
              >
                 <span>NEXT</span>
                 <ChevronRight className="w-8 h-8" />
              </PainterButton>
            )}
          </div>
        </div>
      </PainterCard>

      <PainterCard className={cn("relative", isEditorial ? "p-8" : "p-6")}>
        {isEditorial && (
          <div className="absolute -top-4 -left-4 bg-[#0074D9] text-white px-3 py-1 font-black italic z-10">
            DOCUMENTS D1-D16
          </div>
        )}
        <h2 className="text-4xl font-black mb-12">{language === 'ZH' ? '應檢附清單' : 'Required Files'}</h2>
        <div className="space-y-4 max-h-[600px] overflow-y-auto pr-2 custom-scrollbar">
          {results.length > 0 ? (
             <div className="divide-y-4 divide-black">
               <div className="grid grid-cols-6 gap-4 pb-4 text-[10px] font-black uppercase opacity-60">
                 <div className="col-span-1">Code</div>
                 <div className="col-span-4">Requirement</div>
                 <div className="col-span-1 text-center">Status</div>
               </div>
               {results.map((doc, i) => (
                 <motion.div
                   initial={{ opacity: 0, x: 10 }}
                   animate={{ opacity: 1, x: 0 }}
                   transition={{ delay: i * 0.05 }}
                   key={doc.id}
                   className={cn(
                     "grid grid-cols-6 gap-4 py-4 items-center group transition-colors",
                     doc.status === '╳' ? "opacity-30" : "hover:bg-black/5"
                   )}
                 >
                   <div className="col-span-1 font-mono font-black text-xs">{doc.id}</div>
                   <div className="col-span-4 font-bold text-sm tracking-tight">{doc.name}</div>
                   <div className={cn(
                     "col-span-1 text-center font-black text-2xl",
                     doc.status === '○' ? "text-[#0074D9]" : 
                     doc.status === '△' ? "text-[#FF4136]" : ""
                   )}>
                     {doc.status === '○' ? '●' : doc.status === '△' ? '▲' : '╳'}
                   </div>
                 </motion.div>
               ))}
             </div>
          ) : (
            <div className="h-full flex flex-col items-center justify-center opacity-30 text-center py-24">
              <FileText className="w-20 h-20 mb-6" />
              <p className="text-xl font-bold uppercase tracking-widest">{language === 'ZH' ? '啟動判定以產生清單' : 'Start interrogation to build list'}</p>
            </div>
          )}
        </div>
      </PainterCard>
    </div>
  );
}
