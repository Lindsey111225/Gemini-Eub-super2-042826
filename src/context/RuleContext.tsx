import React, { createContext, useContext, useState } from 'react';
import { RuleConfig } from '../types';
import { DEFAULT_RULES } from '../constants/rules';

interface RuleContextType {
  rules: RuleConfig;
  updateRules: (newRules: RuleConfig) => void;
  exportRules: () => void;
  importRules: (file: File) => Promise<void>;
}

const RuleContext = createContext<RuleContextType | undefined>(undefined);

export function RuleProvider({ children }: { children: React.ReactNode }) {
  const [rules, setRules] = useState<RuleConfig>(DEFAULT_RULES);

  const updateRules = (newRules: RuleConfig) => {
    setRules(newRules);
  };

  const exportRules = () => {
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(rules, null, 2));
    const downloadAnchorNode = document.createElement('a');
    downloadAnchorNode.setAttribute("href", dataStr);
    downloadAnchorNode.setAttribute("download", "mdpass_rules.json");
    document.body.appendChild(downloadAnchorNode);
    downloadAnchorNode.click();
    downloadAnchorNode.remove();
  };

  const importRules = async (file: File) => {
    const text = await file.text();
    try {
      const parsed = JSON.parse(text);
      setRules(parsed);
    } catch (e) {
      alert("Invalid JSON format");
    }
  };

  return (
    <RuleContext.Provider value={{ rules, updateRules, exportRules, importRules }}>
      {children}
    </RuleContext.Provider>
  );
}

export function useRules() {
  const context = useContext(RuleContext);
  if (!context) throw new Error('useRules must be used within RuleProvider');
  return context;
}
