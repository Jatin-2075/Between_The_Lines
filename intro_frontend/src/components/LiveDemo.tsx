import { useState } from "react";
import Section from "./Section";
import { SAMPLE } from "../data";

export default function LiveDemo() {
  const [i, setI] = useState(0);
  const [revealed, setRevealed] = useState(false);
  const line = SAMPLE[i];
  const cls = line.tone.toLowerCase().replace(" ", "-");

  const go = (n: number) => {
    setI(n);
    setRevealed(false);
  };

  return (
    <Section id="demo" eyebrow="Preview" title="What the result will look like">
      <p className="notice">Simulated examples for illustration. This is a designed mockup, not output from a trained model.</p>
      <div className="demo">
        <div className="transcript">
          <div className="chips">
            {SAMPLE.map((s, n) => (
              <button key={s.text} className={`step ${n === i ? "on" : ""}`} onClick={() => go(n)}>
                {s.speaker}
              </button>
            ))}
          </div>
          <div className="speech">
            <span className="muted">{line.speaker} says:</span>
            <p className="quote">&ldquo;{line.text}&rdquo;</p>
          </div>
          <p className="muted pad">Try it: guess the tone first, then press reveal.</p>
          <button className="btn small" onClick={() => setRevealed(true)}>Reveal the tone</button>
        </div>
        <div className="side">
          {revealed ? (
            <>
              <div className={`tone-pill ${cls}`}>{line.tone}</div>
              <div className="conf">
                <div className="conf-fill" style={{ width: `${line.conf}%` }} />
              </div>
              <p className="muted">Confidence {line.conf} out of 100</p>
              <p className="why-box"><strong>Why:</strong> {line.cues}</p>
            </>
          ) : (
            <p className="muted pad">The tone and the reasons appear here.</p>
          )}
        </div>
      </div>
    </Section>
  );
}
