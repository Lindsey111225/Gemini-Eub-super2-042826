import { RuleConfig, Origin, RiskClass, ApplicationType } from '../types';

export const DEFAULT_RULES: RuleConfig = {
  baseDocs: {
    "D1": "申請書 (Application Form)",
    "D2": "標籤說明書 (Label/Instruction)",
    "D3": "許可執照 (License)",
    "D4": "FSC (Certificate of Free Sale)",
    "D5": "LOA (Letter of Authorization)",
    "D6": "QMS/GMP (Quality Management System)",
    "D7": "臨床前資料 (Pre-clinical Data)",
    "D8": "結構規格 (Structure & Spec)",
    "D9": "臨床證據 (Clinical Evidence)",
    "D10": "輻射資料 (Radiation Data)",
    "D11": "STED (Summary Technical Documentation)",
    "D12": "不同品名函 (Different Name Proof)",
    "D13": "原標籤影本 (Original Label Copy)",
    "D14": "原許可證影本 (Original License Copy)",
    "D15": "其他 (Others)",
    "D16": "送驗 (Sample Testing)"
  },
  scenarios: [
    {
      "id": "S01",
      "name": "國產二級標準案 (Domestic Class II Standard)",
      "conditions": { "origin": Origin.DOMESTIC, "risk": RiskClass.CLASS_2, "type": ApplicationType.STANDARD },
      "docRequirements": {
        "D1": "○", "D2": "○", "D3": "○", "D6": "○", "D7": "△", "D8": "○", "D15": "△", "D16": "△"
      }
    },
    {
      "id": "S02",
      "name": "輸入二級標準案 (Import Class II Standard)",
      "conditions": { "origin": Origin.IMPORT, "risk": RiskClass.CLASS_2, "type": ApplicationType.STANDARD },
      "docRequirements": {
        "D1": "○", "D2": "○", "D3": "○", "D4": "△", "D5": "○", "D6": "○", "D7": "△", "D8": "○", "D15": "△", "D16": "△"
      }
    },
    {
      "id": "S03",
      "name": "國產三級標準案 (Domestic Class III Standard)",
      "conditions": { "origin": Origin.DOMESTIC, "risk": RiskClass.CLASS_3, "type": ApplicationType.STANDARD },
      "docRequirements": {
        "D1": "○", "D2": "○", "D3": "○", "D6": "○", "D7": "○", "D8": "○", "D11": "○", "D15": "△", "D16": "△"
      }
    },
    {
      "id": "S04",
      "name": "輸入三級標準案 (Import Class III Standard)",
      "conditions": { "origin": Origin.IMPORT, "risk": RiskClass.CLASS_3, "type": ApplicationType.STANDARD },
      "docRequirements": {
        "D1": "○", "D2": "○", "D3": "○", "D4": "△", "D5": "○", "D6": "○", "D7": "○", "D8": "○", "D9": "△", "D11": "○", "D15": "△", "D16": "△"
      }
    },
    {
      "id": "S05",
      "name": "同一產品不同品名 (國產) (Diff Name Domestic)",
      "conditions": { "origin": Origin.DOMESTIC, "type": ApplicationType.DIFF_NAME },
      "docRequirements": {
         "D1": "○", "D2": "○", "D3": "○", "D12": "○", "D13": "○", "D14": "○", "D15": "△"
      }
    },
    {
      "id": "S06",
      "name": "同一產品不同品名 (輸入) (Diff Name Import)",
      "conditions": { "origin": Origin.IMPORT, "type": ApplicationType.DIFF_NAME },
      "docRequirements": {
         "D1": "○", "D2": "○", "D3": "○", "D4": "○", "D5": "○", "D12": "○", "D13": "○", "D14": "○", "D15": "△"
      }
    },
    {
      "id": "S07",
      "name": "專供外銷 (Export Only)",
      "conditions": { "type": ApplicationType.EXPORT_ONLY },
      "docRequirements": {
        "D1": "○", "D3": "○", "D6": "○", "D15": "○"
      }
    },
    {
      "id": "S08",
      "name": "二級簡化程序 (7-2-1) (Class II Simplified 721)",
      "conditions": { "risk": RiskClass.CLASS_2, "isSimplified721": true },
      "docRequirements": {
        "D1": "○", "D2": "○", "D3": "○", "D6": "○", "D7": "╳", "D8": "○", "D11": "○"
      }
    },
    {
      "id": "S09",
      "name": "類似品免臨床 (Class II w/ Similar)",
      "conditions": { "risk": RiskClass.CLASS_2, "hasSimilar": true },
      "docRequirements": {
        "D7": "△", "D9": "╳"
      }
    },
    {
      "id": "S10",
      "name": "無類似品二級 (Class II No Similar)",
      "conditions": { "risk": RiskClass.CLASS_2, "hasSimilar": false },
      "docRequirements": {
        "D7": "○", "D9": "○"
      }
    },
    {
      "id": "S15",
      "name": "藥轉醫過渡案 (Pharma to MD)",
      "conditions": { "isMedToMd": true },
      "docRequirements": {
        "D6": "△", "D15": "○"
      }
    },
    {
      "id": "S17",
      "name": "全球首創 (First in World)",
      "conditions": { "risk": RiskClass.CLASS_3, "isFirstInWorld": true },
      "docRequirements": {
        "D4": "╳", "D15": "○"
      }
    }
  ],
  "attributeOverrides": {
    "isRadiation": { "D10": "○" },
    "isChinaOrigin": { "D15": "○" },
    "isAnimalTissue": { "D15": "○" },
    "isSimplified721": { "D7": "△", "D11": "○" },
    "isSamd": { "D8": "○", "D16": "╳" },
    "isContractMfg": { "D3": "○", "D15": "○" },
    "isInstrument": { "D8": "△", "D15": "△" }
  }
};
