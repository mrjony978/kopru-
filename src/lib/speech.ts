// Brauzerning o'z ovozi (Web Speech API). Qo'shimcha xizmat yoki to'lov talab qilmaydi.
// Ovoz sifati qurilmada o'rnatilgan turk tili ovoziga bog'liq.

export function canSpeak(): boolean {
  return typeof window !== "undefined" && "speechSynthesis" in window;
}

export function speakTurkish(text: string): boolean {
  if (!canSpeak()) return false;

  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = "tr-TR";
  utterance.rate = 0.9;
  window.speechSynthesis.speak(utterance);
  return true;
}
