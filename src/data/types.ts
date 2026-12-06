export type Example = { tr: string; uz: string };

export type Lesson = {
  slug: string;
  title: string;
  summary: string;
  explanation: string[];
  rules: string[];
  examples: Example[];
};

export type Flashcard = {
  tr: string;
  uz: string;
  example: string;
  exampleUz: string;
};

export type QuizQuestion = {
  question: string;
  options: string[];
  answer: number;
  explanation: string;
};

export type Sound = {
  letter: string;
  sound: string;
  example: string;
  uz: string;
  note: string;
};
