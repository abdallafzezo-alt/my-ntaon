import type { DiagramType } from '../../types/curriculum';

export interface RevisionTFQuestion {
  id: string;
  number: number;
  statement: string;
  isTrue: boolean;
  explanation: string;
  note?: string;
}

export interface RevisionMCQQuestion {
  id: string;
  number: number;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface RevisionCompleteQuestion {
  id: string;
  number: number;
  prompt: string; // Use ____ for blank slots
  answer: string;
  hint?: string;
}

export interface RevisionQAItem {
  id: string;
  category: 'تعريف' | 'علل' | 'مقالي' | 'وظيفة';
  question: string;
  answer: string;
}

export interface RevisionMathProblem {
  id: string;
  title: string;
  given: string[];
  formula: string;
  steps: string[];
  finalAnswer: string;
  note?: string;
}

export interface RevisionSummaryTable {
  id: string;
  title: string;
  subtitle?: string;
  headers: string[];
  rows: string[][];
}

export interface RevisionSummaryCard {
  id: string;
  title: string;
  badge?: string;
  bullets: string[];
  codeSnippet?: string;
}

export interface RevisionDiagramSpec {
  id: string;
  diagramType: DiagramType;
  title: string;
  caption: string;
}

export interface RevisionSubjectData {
  id: string;
  title: string;
  subtitle: string;
  sourceLabel: string;
  accentColor: 'violet' | 'emerald' | 'burgundy' | 'teal';
  description: string;
  tfQuestions: RevisionTFQuestion[];
  mcqQuestions: RevisionMCQQuestion[];
  completeQuestions: RevisionCompleteQuestion[];
  qaItems: RevisionQAItem[];
  mathProblems: RevisionMathProblem[];
  summaryTables: RevisionSummaryTable[];
  summaryCards: RevisionSummaryCard[];
  diagrams: RevisionDiagramSpec[];
}

export interface RevisionProgressEntry {
  tfAnswers: Record<string, boolean>; // questionId -> user's boolean choice
  mcqAnswers: Record<string, number>; // questionId -> user's option index
  completedCheckedIds: string[];
}

export type RevisionProgressMap = Record<string, RevisionProgressEntry>;
