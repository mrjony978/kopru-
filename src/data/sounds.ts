import type { Sound } from "./types";

// Turk alifbosining o'ziga xos harflari. Yangi harf yoki misol qo'shish uchun shu ro'yxatni to'ldiring.
export const sounds: Sound[] = [
  {
    letter: "ç",
    sound: "«ch» kabi",
    example: "çay",
    uz: "choy",
    note: "O'zbekchadagi «ch» ga o'xshaydi: chiroq, choy.",
  },
  {
    letter: "ş",
    sound: "«sh» kabi",
    example: "şarkı",
    uz: "qo'shiq",
    note: "O'zbekchadagi «sh» ga o'xshaydi: shahar, shu.",
  },
  {
    letter: "c",
    sound: "«j» kabi",
    example: "cam",
    uz: "shisha",
    note: "O'zbekchadagi «j» ga o'xshaydi: jon, jahon.",
  },
  {
    letter: "ı",
    sound: "nuqtasiz «i»",
    example: "ılık",
    uz: "iliq",
    note: "Lablar cho'zilmaydi, til orqaga tortiladi. Ruscha «ы» ga yaqin.",
  },
  {
    letter: "i",
    sound: "nuqtali «i»",
    example: "iki",
    uz: "ikki",
    note: "Oddiy «i» tovushi, lablar cho'zilgan holda.",
  },
  {
    letter: "ö",
    sound: "lablar yumaloq, «e»",
    example: "göz",
    uz: "ko'z",
    note: "Lablarni yumaloq qilib «e» deb ayting.",
  },
  {
    letter: "ü",
    sound: "lablar yumaloq, «i»",
    example: "üç",
    uz: "uch",
    note: "Lablarni yumaloq qilib «i» deb ayting.",
  },
  {
    letter: "ğ",
    sound: "deyarli aytilmaydi",
    example: "dağ",
    uz: "tog'",
    note: "Yumshoq g'. Undan oldingi unlini cho'zadi: dağ – «daa».",
  },
];
