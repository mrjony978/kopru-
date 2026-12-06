import Link from "next/link";
import { notFound } from "next/navigation";
import CompleteLessonButton from "@/components/CompleteLessonButton";
import SpeakButton from "@/components/SpeakButton";
import { lessons } from "@/data/content";

type Props = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return lessons.map((lesson) => ({ slug: lesson.slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const lesson = lessons.find((item) => item.slug === slug);
  return { title: lesson ? lesson.title : "Dars topilmadi" };
}

export default async function LessonPage({ params }: Props) {
  const { slug } = await params;
  const index = lessons.findIndex((item) => item.slug === slug);

  if (index === -1) {
    notFound();
  }

  const lesson = lessons[index];
  const previous = lessons[index - 1];
  const next = lessons[index + 1];

  return (
    <article className="stack-xl">
      <header className="stack">
        <Link href="/darslar" className="back-link">
          ← Yo'l xaritasi
        </Link>
        <p className="eyebrow">{index + 1}-bosqich</p>
        <h1 className="page-title">{lesson.title}</h1>
        <p className="lead">{lesson.summary}</p>
      </header>

      <section className="stack">
        {lesson.explanation.map((paragraph) => (
          <p key={paragraph} className="body-text">
            {paragraph}
          </p>
        ))}
      </section>

      <section className="stack">
        <h2 className="section-title">Qoidalar</h2>
        <ul className="rule-list">
          {lesson.rules.map((rule) => (
            <li key={rule}>{rule}</li>
          ))}
        </ul>
      </section>

      <section className="stack">
        <h2 className="section-title">Misollar</h2>
        <ul className="choices">
          {lesson.examples.map((example) => (
            <li key={example.tr} className="example">
              <p className="example-tr">{example.tr}</p>
              <p className="example-uz">{example.uz}</p>
              <div className="speak-row">
                <SpeakButton text={example.tr} />
              </div>
            </li>
          ))}
        </ul>
      </section>

      <CompleteLessonButton slug={lesson.slug} />

      <nav className="lesson-nav">
        {previous ? (
          <Link href={`/darslar/${previous.slug}`} className="btn btn-ghost">
            ← Oldingi dars
          </Link>
        ) : (
          <span />
        )}
        {next ? (
          <Link href={`/darslar/${next.slug}`} className="btn">
            Keyingi dars →
          </Link>
        ) : (
          <span />
        )}
      </nav>
    </article>
  );
}
