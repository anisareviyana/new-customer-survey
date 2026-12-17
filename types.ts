export type Language = 'id' | 'en';

export enum QuestionType {
  SINGLE_CHOICE = 'SINGLE_CHOICE',
  MULTIPLE_CHOICE = 'MULTIPLE_CHOICE', // Checkboxes
  GRID = 'GRID',
  TEXT = 'TEXT',
  TEXT_AREA = 'TEXT_AREA', // Multiline text
  SCALE = 'SCALE', // Linear scale
  BOOLEAN = 'BOOLEAN' // Yes/No simple
}

export interface Option {
  label: string;
  value: string;
  description?: string;
}

export interface GridRow {
  id: string;
  label: string;
  hint?: string;
}

export interface Question {
  id: string;
  number: string; // The displayed number (e.g., "1", "2")
  text: string;
  subtitle?: string;
  type: QuestionType;
  options?: Option[]; // For Single/Multiple choice/Grid columns
  rows?: GridRow[]; // For Grid rows
  placeholder?: string;
  inputType?: 'text' | 'email' | 'tel' | 'number' | 'date';
  conditionalOn?: {
    questionId: string;
    value: string | string[];
  };
  required?: boolean;
  displayStyle?: 'default' | 'stars';
  isLarge?: boolean;
  minLabel?: string; // For Scale
  maxLabel?: string; // For Scale
}

export interface SurveyStep {
  id: number;
  code?: string;
  title: string;
  shortTitle?: string;
  iconKey?:
    | 'info'
    | 'trip'
    | 'tour_leader'
    | 'local_guide'
    | 'source'
    | 'interest'
    | 'documents'
    | 'sales'
    | 'story';
  subtitle: string;
  badge?: string;
  questions: Question[];
}

export interface SurveyResponse {
  [key: string]: any;
}