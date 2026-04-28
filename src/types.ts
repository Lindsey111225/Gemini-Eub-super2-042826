export enum RiskClass {
  CLASS_1 = 'CLASS_1',
  CLASS_2 = 'CLASS_2',
  CLASS_3 = 'CLASS_3',
}

export enum Origin {
  DOMESTIC = 'DOMESTIC',
  IMPORT = 'IMPORT',
}

export enum ApplicationType {
  STANDARD = 'STANDARD',
  DIFF_NAME = 'DIFF_NAME',
  EXPORT_ONLY = 'EXPORT_ONLY',
}

export interface RuleScenario {
  id: string;
  name: string;
  conditions: {
    origin?: Origin;
    risk?: RiskClass;
    type?: ApplicationType;
    [key: string]: any;
  };
  docRequirements: Record<string, string>; // e.g., { "D1": "○", "D2": "△" }
}

export interface RuleConfig {
  baseDocs: Record<string, string>;
  scenarios: RuleScenario[];
  attributeOverrides: Record<string, Record<string, string>>;
}

export interface AppState {
  language: 'EN' | 'ZH';
  theme: string;
  isDark: boolean;
}

export interface DocumentResult {
  id: string;
  name: string;
  status: '○' | '△' | '╳';
  note?: string;
}

export interface AgentConfig {
  id: string;
  name: string;
  identity: string;
  model: string;
  prompt: string;
  maxTokens: number;
  output?: string;
}
