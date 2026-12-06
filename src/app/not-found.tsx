import Link from "next/link";

export default function NotFound() {
  return (
    <div className="card stack empty-state">
      <p className="eyebrow">404</p>
      <h1 className="section-title">Sahifa topilmadi</h1>
      <p className="lead">Bu manzil mavjud emas yoki o'chirilgan.</p>
      <div>
        <Link href="/" className="btn">
          Bosh sahifaga qaytish
        </Link>
      </div>
    </div>
  );
}
