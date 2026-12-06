// Barcha o'quv materiali shu yerdan eksport qilinadi. Komponentlar faqat shu faylni import qiladi.
//
// Material qo'shish:
//   - Dars:           src/data/lessons.ts
//   - So'z:           src/data/words.ts
//   - Test savoli:    src/data/quiz.ts
//   - Talaffuz:       src/data/sounds.ts
// Har bir faylda namuna yozuvlari bor. Qo'shgandan keyin sayt o'zi yangilanadi.

export type { Example, Lesson, Flashcard, QuizQuestion, Sound } from "./types";
export { lessons } from "./lessons";
export { flashcards } from "./words";
export { quizQuestions } from "./quiz";
export { sounds } from "./sounds";
