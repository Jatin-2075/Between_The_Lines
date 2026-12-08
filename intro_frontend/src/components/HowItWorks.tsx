import { useState } from "react";
import Section from "./Section";

const STEPS = [
  { h: "Input", p: "Video, audio and transcript of one speaker. We start from the Ego4D \"Talking to me\" task, which already finds who is addressing the camera wearer.", stack: "Ego4D clips (exists). Tone labels are not included, so we add a small labelled set." },
  { h: "Encoders", p: "Three ready-made models read the signals: face and gaze, voice pitch and pace, and the meaning of the words.", stack: "Pre-trained video, audio and text encoders (to be chosen)." },
  { h: "Fusion", p: "A small network learns to combine the three signals. This is the part we train.", stack: "A lightweight fusion head on top of frozen encoders." },
  { h: "Output", p: "One of five tones with a confidence score, or \"unsure\" when evidence is weak.", stack: "Confidence is checked against real accuracy before we trust it." },
  { h: "Display", p: "A quiet label beside the speaker, with the reasons one tap away.", stack: "React and TypeScript web app first, phone later." },
];

export default function HowItWorks() {
  const [open, setOpen] = useState(0);
  const s = STEPS[open];
  return (
    <Section id="how" eyebrow="How it works" title="Five steps from a conversation to a clear label">
      <div className="pipeline">
        {STEPS.map((st, i) => (
          <button key={st.h} className={`step ${i === open ? "on" : ""}`} onClick={() => setOpen(i)}>
            <span className="num">{i + 1}</span>
            {st.h}
          </button>
        ))}
      </div>
      <div className="detail">
        <h3>{s.h}</h3>
        <p>{s.p}</p>
        <p className="muted">{s.stack}</p>
      </div>
      <p className="muted">To prove it works, we will compare text only, audio only, video only and all three together.</p>
    </Section>
  );
}
