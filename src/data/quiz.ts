import type { QuizQuestion } from "./types";

// Yangi savol qo'shish: question, options (variantlar), answer (to'g'ri variant indeksi, 0 dan boshlab), explanation.
export const quizQuestions: QuizQuestion[] = [
  {
    question: "Eğer yarın hava güzel ___, piknige gideriz.",
    options: ["olursa", "olmuş", "olsaydı"],
    answer: 0,
    explanation: "Real kelajakdagi shart uchun şart kipi (-sa/-se) ishlatiladi: olursa. \"Olsaydı\" esa aslida bo'lmagan shart uchun.",
  },
  {
    question: "Kapı ___.",
    options: ["açtı", "açıldı", "açtırdı"],
    answer: 1,
    explanation: "Eshik o'z-o'zidan emas, kimdir tomonidan ochilgan, ish-harakat muhim emas. Bu edilgen çatı: açıldı.",
  },
  {
    question: "Annem bana elbise ___.",
    options: ["dikti", "diktirdi", "dikildi"],
    answer: 1,
    explanation: "Onam kiyimni o'zi tikmagan, tikuvchiga tikdirgan. Bu ettirgen çatı: diktirdi.",
  },
  {
    question: "Duyduğuma göre Ali çok iyi bir aşçı ___.",
    options: ["imiş", "ise", "olmuş"],
    answer: 0,
    explanation: "\"Duyduğuma göre\" (eshitishimcha) bo'lsa, rapor edilgan -miş ishlatiladi: imiş.",
  },
  {
    question: "Yağmura ___ dışarı çıktık.",
    options: ["rağmen", "çünkü", "halbuki"],
    answer: 0,
    explanation: "\"-ga qaramay\" ma'nosidagi so'z \"rağmen\". U ot yoki olmoshdan keyin keladi: yağmura rağmen.",
  },
  {
    question: "Eve ___, hemen uyudum.",
    options: ["gelince", "gelmeden", "gelirken"],
    answer: 0,
    explanation: "Uyga kelishim bilan darhol uxlaganman. Vaqt ketma-ketligi uchun -ınca shakli to'g'ri: gelince.",
  },
  {
    question: "Türkçeyi biraz ___.",
    options: ["konuşabilirim", "konuşmalıyım", "konuşuyordum"],
    answer: 0,
    explanation: "Imkoniyat -abil/-ebil bilan ifodalanadi: konuşabilirim (gapira olaman).",
  },
  {
    question: "Film ___.",
    options: ["başlamak üzere", "başladı", "başlamalı"],
    answer: 0,
    explanation: "Boshlanish arafasidagi holat -mek üzere bilan aytiladi: başlamak üzere (boshlanish arafasida).",
  },
  {
    question: "Yemek ___ telefona bakma.",
    options: ["yerken", "yedikten", "yiyecek"],
    answer: 0,
    explanation: "Ikki harakat bir vaqtda davom etsa, -ken ishlatiladi: yerken (yeyayotganda).",
  },
  {
    question: "Hasta ___ için işe gelemedim.",
    options: ["olduğum", "olmak", "olsaydım"],
    answer: 0,
    explanation: "Sabab -dığı için bilan beriladi. Egalik shakli bilan: olduğum için (bo'lganim uchun).",
  },
  {
    question: "Yağmur yağsa ___ dışarı çıkacağım.",
    options: ["da", "ise", "ama"],
    answer: 0,
    explanation: "Qarshilik -sa da bilan beriladi: yağsa da (yog'sa ham). \"Da\" alohida yoziladi.",
  },
  {
    question: "Yarın erken ___.",
    options: ["kalkmalıyım", "kalkabilirim", "kalkmıyorum"],
    answer: 0,
    explanation: "Kerak bo'lgan ish uchun -meli/-malı ishlatiladi: kalkmalıyım (turishim kerak).",
  },
];
