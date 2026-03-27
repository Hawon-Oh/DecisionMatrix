export interface Criterion {
  id: string;
  name: string;
  weight: number; // 1-5
  description?: string;
}

export interface Option {
  id: string;
  name: string;
  description?: string;
}

export interface Score {
  optionId: string;
  criterionId: string;
  value: number; // 1-10
  note?: string;
}

export interface Matrix {
  id: string;
  title: string;
  description?: string;
  criteria: Criterion[];
  options: Option[];
  scores: Score[];
  createdAt: string;
  updatedAt: string;
}

export interface OptionResult {
  option: Option;
  totalScore: number;
  weightedScore: number;
  scores: { criterion: Criterion; raw: number; weighted: number }[];
  rank: number;
}
