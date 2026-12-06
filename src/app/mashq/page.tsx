import QuizPlayer from "@/components/QuizPlayer";

export const metadata = {
  title: "Mashq",
};

export default function PracticePage() {
  return (
    <div className="stack-xl">
      <header className="stack">
        <p className="eyebrow">Bilimni sinash</p>
        <h1 className="page-title">Mashq</h1>
        <p className="lead">Har bir savolda to'g'ri javobni tanlang. Javobdan keyin tushuntirish chiqadi.</p>
      </header>
      <QuizPlayer />
    </div>
  );
}
