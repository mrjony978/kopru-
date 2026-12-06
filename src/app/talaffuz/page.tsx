import SpeakButton from "@/components/SpeakButton";
import { sounds } from "@/data/content";

export const metadata = {
  title: "Talaffuz",
};

export default function PronunciationPage() {
  return (
    <div className="stack-xl">
      <header className="stack">
        <p className="eyebrow">Ovoz va yozuv</p>
        <h1 className="page-title">Talaffuz</h1>
        <p className="lead">Turk alifbosining o'ziga xos harflari. Har bir misolni tinglab, takrorlang.</p>
      </header>

      <ul className="sound-list">
        {sounds.map((item) => (
          <li key={item.letter} className="card sound-card">
            <p className="sound-letter">{item.letter}</p>
            <div className="stack">
              <p className="card-title">{item.sound}</p>
              <p className="muted">{item.note}</p>
              <p className="example-tr">
                {item.example} <span className="example-uz">— {item.uz}</span>
              </p>
              <div>
                <SpeakButton text={item.example} />
              </div>
            </div>
          </li>
        ))}
      </ul>

      <p className="muted">
        Ovoz qurilmangizdagi turk tili ovozidan chiqadi. Agar ovoz eshitilmasa, telefon yoki kompyuter sozlamalarida turk tili ovozini o'rnating.
      </p>
    </div>
  );
}
