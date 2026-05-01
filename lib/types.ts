export interface CodeBlock {
  code: string;
  label?: string;
  labelType?: 'good' | 'bad' | 'ng' | 'rx';
}

export interface CompareBlock {
  angular?: string;
  react?: string;
  left?: string;
  right?: string;
  leftTitle?: string;
  rightTitle?: string;
  leftType?: 'good' | 'bad' | 'ng' | 'rx' | 'warn' | 'success';
  rightType?: 'good' | 'bad' | 'ng' | 'rx' | 'warn' | 'success';
}

export interface Callout {
  type: 'tip' | 'warn' | 'danger';
  icon: string;
  text: string;
}

export interface QABlock {
  question: string;
  answer: string;
}

export interface MapRow {
  col1: string;
  col2: string;
  col3: string;
}

export interface MapTable {
  headers: [string, string, string];
  rows: MapRow[];
}

export type ContentBlock =
  | { type: 'text'; value: string }
  | { type: 'heading'; value: string }
  | { type: 'code'; value: CodeBlock }
  | { type: 'compare'; value: CompareBlock }
  | { type: 'callout'; value: Callout }
  | { type: 'qa'; value: QABlock }
  | { type: 'table'; value: MapTable }
  | { type: 'list'; value: string[] };

export interface Lesson {
  id: string;
  title: string;
  content: ContentBlock[];
}

export interface Section {
  id: string;
  tag: string;
  title: string;
  lessons: Lesson[];
}
