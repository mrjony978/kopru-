import LessonPath from "@/components/LessonPath";

export const metadata = {
  title: "Darslar",
};

export default function LessonsPage() {
  return (
    <div className="stack-xl">
      <header className="stack">
        <p className="eyebrow">Yo'l xaritasi</p>
        <h1 className="page-title">Darslar</h1>
        <p className="lead">
          Darslarni ketma-ket o'ting. Tugatgan bosqichingiz yo'lda belgilanadi.
        </p>
      </header>
      <LessonPath />
    </div>
  );
}
