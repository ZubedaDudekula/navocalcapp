
export interface Calculation {
  id: string;
  expression: string;
  result: string;
  timestamp: number;
}

export interface AIInsight {
  explanation: string;
  steps: string[];
  concept: string;
}

export type CalculatorMode = 'standard' | 'scientific' | 'ai';
