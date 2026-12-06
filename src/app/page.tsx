import Link from "next/link";
import DailyWord from "@/components/DailyWord";
import ProgressSummary from "@/components/ProgressSummary";

export default function HomePage() {
  return (
    <div className="stack-xl">
      <section className="hero">
        <p className="eyebrow">B2 · Turk tili</p>
        <h1 className="display hero-title">Ikki til o'rtasida ko'prik quring</h1>
        <p className="lead">
          Turk tilining B2 darajasi o'zbekcha tushuntirishlar, aniq misollar, takror tizimi va mashqlar bilan.
        </p>
        <div className="actions">
          <Link href="/darslar" className="btn">
            Darslarni boshlash
          </Link>
          <Link href="/takror" className="btn btn-ghost">
            Takrorlash
          </Link>
        </div>
      </section>

      <section className="stack">
        <h2 className="section-title">Sizning yo'lingiz</h2>
        <ProgressSummary />
      </section>

      <section className="stack">
        <h2 className="section-title">Bugungi so'z</h2>
        <DailyWord />
      </section>
    </div>
  );
}
