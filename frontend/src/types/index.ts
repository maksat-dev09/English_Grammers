// Core types for the Grammar Master application

export type TenseId = 
  | 'present-simple' 
  | 'present-continuous' 
  | 'present-perfect' 
  | 'present-perfect-continuous'
  | 'past-simple' 
  | 'past-continuous' 
  | 'past-perfect' 
  | 'past-perfect-continuous'
  | 'future-simple' 
  | 'future-continuous' 
  | 'future-perfect' 
  | 'future-perfect-continuous';

export type ExerciseType = 'inline' | 'typed' | 'choice' | 'word-order';

export interface Verb {
  base: string;
  v1s?: string;
  v2?: string;
  v3?: string;
  ing?: string;
}

export interface Formula {
  affirmative: string;
  negative: string;
  question: string;
}

export interface Section {
  id: number;
  title: string;
  type: ExerciseType;
  itemCount: number;
}

export interface TenseData {
  tenseName: string;
  accentColor: string;
  formula: Formula;
  timeMarkers: string[];
  examples: string[];
  verbs: Verb[];
  verbTableColumns: string[];
  sections: Section[];
  speakingQuestions: string[];
}

export interface GrammarInventory {
  [key: string]: TenseData;
}

export interface User {
  id: string;
  email: string;
  role: 'user' | 'admin';
  createdAt: string;
}

export interface UserProgress {
  userId: string;
  tenseId: TenseId;
  sectionId: number;
  completed: number;
  total: number;
  lastActivity: string;
}

export interface ExerciseAttempt {
  id: string;
  userId: string;
  tenseId: TenseId;
  sectionId: number;
  score: number;
  total: number;
  timestamp: string;
}

export interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
}

export interface Theme {
  mode: 'light' | 'dark';
}
