import AuthForm from "@/components/AuthForm";

export const metadata = {
  title: "Kirish",
};

export default function LoginPage() {
  return (
    <div className="stack-xl">
      <header className="stack">
        <p className="eyebrow">Hisob</p>
        <h1 className="page-title">Kirish</h1>
        <p className="lead">Hisob oching, shunda progressingiz barcha qurilmalarda saqlanadi.</p>
      </header>
      <AuthForm />
    </div>
  );
}
