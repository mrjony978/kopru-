import ReviewSession from "@/components/ReviewSession";

export const metadata = {
  title: "Takror",
};

export default function ReviewPage() {
  return (
    <div className="stack-xl">
      <header className="stack">
        <p className="eyebrow">Takrorlash tizimi</p>
        <h1 className="page-title">Takror</h1>
        <p className="lead">Kartochkani bosib tarjimasini ko'ring, so'ng bilganingizni belgilang.</p>
      </header>
      <ReviewSession />
    </div>
  );
}
