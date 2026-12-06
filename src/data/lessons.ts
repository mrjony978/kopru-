import type { Lesson } from "./types";

// Har bir dars alohida obyekt. Yangi dars qo'shish uchun ro'yxat oxiriga shunday obyekt yozing.
// slug: manzilda ishlatiladi (lotin harflari, bo'shliqsiz, masalan "yeni-ders").
export const lessons: Lesson[] = [
  {
    slug: "shart-kipi",
    title: "Şart kipi (-sa / -se)",
    summary: "Biror shart bajarilsa, nima bo'lishini ifodalaydi.",
    explanation: [
      "Şart kipi biror ish ro'y berishi sharti bilan nima bo'lishini bildiradi. O'zbek tilidagi \"agar ... bo'lsa\" konstruksiyasiga to'g'ri keladi.",
      "Fe'l o'zagiga -sa yoki -se qo'shiladi. Qaysi shakl kerakligi o'zakdagi so'nggi unli ingichka bo'lsa -se, yo'g'on bo'lsa -sa.",
    ],
    rules: [
      "O'zak + -sa/-se + shaxs qo'shimchasi: gelsem (agar kelsam), yağsa (agar yog'sa).",
      "Gipotetik (aslida bo'lmagan) shart uchun -saydı / -seydi ishlatiladi: olsaydı, bilseydim.",
    ],
    examples: [
      { tr: "Yağmur yağarsa, evde kalırım.", uz: "Agar yomg'ir yog'sa, uyda qolaman." },
      { tr: "Erken gelirsen, birlikte yemek yeriz.", uz: "Erta kelsang, birga ovqatlanamiz." },
      { tr: "Param olsaydı, o arabayı alırdım.", uz: "Pulim bo'lsa edi, o mashinani sotib olardim." },
    ],
  },
  {
    slug: "mis-zamani",
    title: "Rapor edilen geçmiş zaman (-miş)",
    summary: "Eshitilgan, taxmin qilingan yoki keyin bilib olingan voqealar.",
    explanation: [
      "-miş qo'shimchasi gapiruvchi o'zi ko'rmagan, birovdan eshitgan yoki keyinchalik bilib olgan voqeani bildiradi.",
      "Shuningdek hayrat, shubha yoki taxmin ma'nosini ham beradi. Masalan, \"Kar yağmış!\" gapida hayrat bor.",
    ],
    rules: [
      "O'zak + -mış/-miş/-muş/-müş. Uchinchi shaxsda qo'shimcha shaxs qo'shimchasi qo'shilmaydi: gelmiş, yazmış, okumuş.",
      "O'zbek tilidagi \"-ibdi\" va \"-ekan\" shakllariga mos keladi.",
    ],
    examples: [
      { tr: "Ali sınavı çok iyi vermiş.", uz: "Ali imtihonni juda yaxshi topshirgan ekan." },
      { tr: "Dün gece kar yağmış.", uz: "Kecha kechasi qor yog'ibdi." },
      { tr: "Duyduğuma göre Ayşe Londra'ya taşınmış.", uz: "Eshitishimcha, Oysha Londonga ko'chib ketibdi." },
    ],
  },
  {
    slug: "edilgen-cati",
    title: "Edilgen çatı (-ıl, -il, -ul, -ül, -n)",
    summary: "Ish kim tomonidan bajarilgani muhim bo'lmaganda natijani ta'kidlash.",
    explanation: [
      "Edilgen çatıda fe'l ish-harakatni kim bajarganini emas, ish-harakatning o'zini ta'kidlaydi. O'zbek tilida ham \"ochildi\", \"yozildi\" kabi shakllar shunga o'xshaydi.",
      "Ko'pincha ish bajaruvchi gapda aytilmaydi.",
    ],
    rules: [
      "Undosh bilan tugagan fe'llarga -ıl/-il/-ul/-ül: aç → açıl, yaz → yazıl, çöz → çözül.",
      "Unli bilan tugagan fe'llarga -n: bağla → bağlan.",
      "Kim tomonidan bajarilganini aytish uchun \"tarafından\" ishlatiladi: Kitap Ali tarafından yazıldı (Kitob Ali tomonidan yozilgan).",
      "\"Gitmek\", \"gelmek\", \"olmak\" kabi fe'llarda edilgen shakl yo'q.",
    ],
    examples: [
      { tr: "Kapı açıldı.", uz: "Eshik ochildi." },
      { tr: "Bu sorun sonunda çözüldü.", uz: "Bu muammo nihoyat hal qilindi." },
      { tr: "Kitap, ünlü bir yazar tarafından yazıldı.", uz: "Kitob mashhur yozuvchi tomonidan yozilgan." },
    ],
  },
  {
    slug: "ettirgen-cati",
    title: "Ettirgen çatı (-dır, -tır, -t)",
    summary: "Ishni o'zingiz bajarmay, boshqaga bajartirish.",
    explanation: [
      "Ettirgen çatı ish-harakatni gapiruvchi bevosita bajarmasdan, boshqa birovga bajartirganini bildiradi. O'zbek tilidagi \"qildirdi\", \"yozdirdi\" shakllariga o'xshaydi.",
    ],
    rules: [
      "Unli bilan tugagan fe'llarga -t: oku → okut, uyu → uyut.",
      "Undosh bilan tugagan fe'llarga -dır/-tır: yaz → yazdır, dik → diktir, gül → güldür.",
      "\"Etmek\" bilan tuzilgan birikmalarda -ettir: tamir etmek → tamir ettirmek.",
    ],
    examples: [
      { tr: "Annem bana elbise diktirdi.", uz: "Onam menga kiyim tikdirdi." },
      { tr: "Ali arabasını tamir ettirdi.", uz: "Ali mashinasini ta'mirlatdi." },
      { tr: "Öğretmen öğrencilere kompozisyon yazdırdı.", uz: "O'qituvchi o'quvchilarga insho yozdirdi." },
    ],
  },
  {
    slug: "zaman-zarf-fiilleri",
    title: "Zaman zarf-fiilleri (-ınca, -dığında)",
    summary: "\"Qachon?\" savoliga javob beradigan qurilmalar.",
    explanation: [
      "Zarf-fiillar fe'l shaklida bo'lib, gapda ravish vazifasini bajaradi va ko'pincha \"qachon?\" savoliga javob beradi.",
      "-ınca / -ince shakli ikkinchi harakat birinchisidan darhol keyin sodir bo'lganini bildiradi. -dığında esa vaqtni ta'kidlaydi.",
    ],
    rules: [
      "-ınca / -ince / -unca / -ünce: o'zak + -ınca. Masalan: gelince (kelganda), bitirince (tugatganda).",
      "-dığında / -diğinde / -duğunda / -düğünde: o'zak + -dığında. Masalan: geldiğinde (kelganda).",
      "Ikkala shakl ham \"...dan keyin\" yoki \"...paytda\" ma'nosini beradi.",
    ],
    examples: [
      { tr: "Eve gelince yemek yedim.", uz: "Uyga kelishim bilan ovqat yedim." },
      { tr: "Sen geldiğinde ben uyuyordum.", uz: "Sen kelganingda men uxlab yotgan edim." },
      { tr: "Sınavı bitirince rahatladım.", uz: "Imtihonni tugatishim bilan yengil tortdim." },
    ],
  },
  {
    slug: "sifat-fiiller",
    title: "Sıfat-fiiller (-an, -dığı, -acak)",
    summary: "Fe'llardan sifat yasash: ish-harakat gapdagi otni izohlaydi.",
    explanation: [
      "Sıfat-fiil fe'l o'zagiga qo'shimcha qo'shilib, otni izohlovchi sifat vazifasini bajaradi. Masalan, \"dün okuduğum kitap\" – \"kecha o'qigan kitobim\".",
      "Uch asosiy shakl bor: hozirgi-kelasi zamon (-an/-en), o'tgan zamon (-dığı) va kelasi zamon (-acak/-ecek).",
    ],
    rules: [
      "-an / -en: doimiy yoki davom etayotgan harakat: koşan çocuk (yugurayotgan bola).",
      "-dığı / -diği / -duğu / -düğü + egalik qo'shimchasi: aldığım kitap (men olgan kitob).",
      "-acak / -ecek + egalik qo'shimchasi: gideceğimiz yer (biz boradigan joy).",
    ],
    examples: [
      { tr: "Dün okuduğum kitap çok güzeldi.", uz: "Kecha o'qigan kitobim juda yaxshi edi." },
      { tr: "Yarın gideceğimiz şehir çok uzak.", uz: "Ertaga boradigan shahrimiz juda uzoqda." },
      { tr: "Koşan çocuk düştü.", uz: "Yugurib kelayotgan bola yiqildi." },
    ],
  },
  {
    slug: "baglaclar",
    title: "Bağlaçlar: ama, ancak, çünkü, rağmen, halbuki",
    summary: "Gaplarni bog'lash va ular orasidagi mantiqiy munosabatni ko'rsatish.",
    explanation: [
      "Bağlaçlar ikki gapni yoki gap bo'laklarini bog'lab, ular orasidagi munosabatni ifodalaydi: qarama-qarshilik, sabab yoki natija.",
    ],
    rules: [
      "ama / fakat: \"lekin\", \"biroq\" ma'nosida qarama-qarshilik bildiradi.",
      "ancak: \"lekin\" yoki \"faqat\" ma'nosida keladi.",
      "çünkü: \"chunki\" ma'nosida sabab bildiradi.",
      "rağmen: \"-ga qaramay\" ma'nosida. Ot yoki olmoshdan keyin keladi: yağmura rağmen (yomg'irga qaramay).",
      "halbuki: \"aksincha\", \"holbuki\" ma'nosida, kutilganga zid holatni bildiradi.",
    ],
    examples: [
      { tr: "Çok çalıştım, ama sınavı geçemedim.", uz: "Ko'p harakat qildim, lekin imtihondan o'ta olmadim." },
      { tr: "Yağmura rağmen dışarı çıktık.", uz: "Yomg'irga qaramay tashqariga chiqdik." },
      { tr: "Erken yattım, çünkü yarın erken kalkacaktım.", uz: "Erta yotdim, chunki ertaga erta turishim kerak edi." },
      { tr: "Herkes gitti; ancak ben burada kaldım.", uz: "Hamma ketdi, faqat men shu yerda qoldim." },
    ],
  },
  {
    slug: "ebil-imkoniyat",
    title: "Imkoniyat va taxmin (-ebil / -abil)",
    summary: "Biror ishni qila olishni yoki ehtimolni bildiradi.",
    explanation: [
      "-ebil / -abil qo'shimchasi harakatning mumkinligini yoki taxminiy ehtimolini bildiradi. Uyg'unlik qoidasi bo'yicha o'zakdagi unli yo'g'on bo'lsa -abil, ingichka bo'lsa -ebil.",
    ],
    rules: [
      "O'zak + -abil/-ebil + zamon + shaxs: yapabilirim (qila olaman), gelebilir (kelishi mumkin).",
      "Inkor shakli -ama / -eme bilan: yapamam (qila olmayman), gelemez (kela olmaydi).",
      "O'tgan zamon: -ebildi / -abildi: yapabildim (qila oldim).",
    ],
    examples: [
      { tr: "Türkçeyi biraz konuşabilirim.", uz: "Turkchani biroz gapira olaman." },
      { tr: "Yarın yağmur yağabilir.", uz: "Ertaga yomg'ir yog'ishi mumkin." },
      { tr: "Bu soruyu çözemedim.", uz: "Bu savolni yecha olmadim." },
    ],
  },
  {
    slug: "mek-uzere",
    title: "Yaqinlashgan harakat (-mek üzere)",
    summary: "Harakat boshlanish arafasida ekanini bildiradi.",
    explanation: [
      "-mek / -mak shaklidagi fe'l \"üzere\" so'zi bilan kelganda, harakat hozir yoki juda yaqin orada boshlanishini bildiradi. O'zbekchada \"-ish arafasida\" ma'nosiga to'g'ri keladi.",
    ],
    rules: [
      "Fe'lning infinitivi + üzere: gitmek üzere (ketish arafasida), kalkmak üzere (jo'nashga tayyorlanmoqda).",
      "\"Üzere\" o'zgarmaydi, doim shu shaklda turadi.",
      "Harakat hali tugamagan, lekin juda yaqin ekanini bildiradi.",
    ],
    examples: [
      { tr: "Otobüs kalkmak üzere.", uz: "Avtobus jo'nashga tayyorlanmoqda." },
      { tr: "Film başlamak üzere.", uz: "Film boshlanish arafasida." },
      { tr: "Yağmur durmak üzere.", uz: "Yomg'ir to'xtash arafasida." },
    ],
  },
  {
    slug: "ken-bir-vaqtda",
    title: "Bir vaqtda davom etayotgan harakat (-ken)",
    summary: "Ikki harakat bir paytda davom etayotganini bildiradi.",
    explanation: [
      "-ken qo'shimchasi fe'l o'zagiga qo'shiladi va ikkinchi harakat davom etayotgan paytda birinchi harakat sodir bo'lganini ko'rsatadi. O'zbekchadagi \"-ayotganda\" ma'nosiga to'g'ri keladi.",
      "Odatda ikkala harakatning ega(si) bir xil bo'ladi.",
    ],
    rules: [
      "O'zak + -ken: yerken (yeyayotganda), giderken (ketayotganda), okurken (o'qiyotganda).",
      "-ken qo'shimchasi o'zgarmaydi, unli uyg'unligiga bog'liq emas.",
    ],
    examples: [
      { tr: "Yemek yerken telefona bakma.", uz: "Ovqat yeyayotganda telefonga qarama." },
      { tr: "Yürürken müzik dinlerim.", uz: "Yurib ketayotganda musiqa tinglayman." },
      { tr: "Okurken not alıyorum.", uz: "O'qiyotganda qisqacha yozib olyapman." },
    ],
  },
  {
    slug: "digi-icin-sabab",
    title: "Sabab bildirish (-dığı için)",
    summary: "Nima uchun harakat yuz berganini ko'rsatadi.",
    explanation: [
      "\"-dığı için\" birikmasi sabab ma'nosini beradi. Sabab gapning birinchi qismida bo'ladi, \"için\" esa \"uchun\" ma'nosida keladi. O'zbekchada \"-gani uchun\" ga to'g'ri keladi.",
    ],
    rules: [
      "O'zak + -dığı/-diği/-duğu/-düğü + egalik qo'shimchasi + için: hasta olduğum için (kasal bo'lganim uchun).",
      "Inkor shaklida: gelmediği için (kelmaganligi uchun).",
      "Egalik qo'shimchasi shaxsga mos keladi: olduğum (men), olduğun (sen), olduğu (u).",
    ],
    examples: [
      { tr: "Hasta olduğum için işe gelemedim.", uz: "Kasal bo'lganim uchun ishga kela olmadim." },
      { tr: "Yağmur yağdığı için maç iptal edildi.", uz: "Yomg'ir yog'gani uchun o'yin bekor qilindi." },
      { tr: "Erken çıktığımız için trafiğe yakalanmadık.", uz: "Erta chiqqanimiz uchun tirbandlikka tushmadik." },
    ],
  },
  {
    slug: "se-de-sa-da",
    title: "Qarshilik: ham ... bo'lsa ham (-se de / -sa da)",
    summary: "Shart bajarilsa ham, asosiy natija o'zgarmasligini bildiradi.",
    explanation: [
      "\"-se de / -sa da\" qarshilikni bildiradi: shart bajarilsa ham, asosiy harakat baribir davom etadi. O'zbekchada \"-sa ham\" ga to'g'ri keladi.",
    ],
    rules: [
      "Shart shakli (-sa/-se) + da/de: yağsa da (yog'sa ham). \"da\" alohida yoziladi.",
      "Ko'pincha ikkinchi qismda \"yine ham\", \"baribir\" kabi ma'no bo'ladi.",
    ],
    examples: [
      { tr: "Yağmur yağsa da dışarı çıkacağım.", uz: "Yomg'ir yog'sa ham tashqariga chiqaman." },
      { tr: "Çok yorulsam da çalışmaya devam ediyorum.", uz: "Juda charchasam ham ishlashni davom ettiryapman." },
      { tr: "Ne kadar uğraşsan da bunu başaramazsın.", uz: "Qancha urinsang ham buni uddalay olmaysan." },
    ],
  },
  {
    slug: "meli-majburiyat",
    title: "Majburiyat va maslahat (-meli / -malı)",
    summary: "Biror ish qilish kerakligini bildiradi.",
    explanation: [
      "-meli / -malı qo'shimchasi harakatning kerakligini yoki maslahatni bildiradi. O'zbekchadagi \"-ishi kerak\" ga to'g'ri keladi.",
    ],
    rules: [
      "O'zak + -meli/-malı + shaxs: gitmeliyim (borishim kerak), okumalısın (o'qishing kerak).",
      "Inkor shakli: gitmemeliyim (bormasligim kerak).",
      "Kuchliroq majburiyat uchun \"zorunda\" ishlatiladi: çalışmak zorundayım (ishlashga majburman).",
    ],
    examples: [
      { tr: "Yarın erken kalkmalıyım.", uz: "Ertaga erta turishim kerak." },
      { tr: "Bu kitabı mutlaka okumalısın.", uz: "Bu kitobni albatta o'qishing kerak." },
      { tr: "Ona bu konuda dürüst olmalıyız.", uz: "Unga bu masalada halol bo'lishimiz kerak." },
    ],
  },
];
