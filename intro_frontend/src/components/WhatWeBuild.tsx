import Section from "./Section";
import { PROJECT_NAME } from "../config";

const FEATURES = [
  { h: "Watch and listen", p: "Takes a conversation clip with video and audio of the person speaking." },
  { h: "Five tone tags", p: "Joking, showing off, sarcastic, serious and annoyed, shown as a small quiet label." },
  { h: "Confidence score", p: "Every tag says how sure the system is, so you know how much to trust it." },
  { h: "An honest \"unsure\"", p: "When face, voice and words disagree, it says unsure instead of guessing." },
  { h: "Reasons you can see", p: "Tap a tag to see the cues, such as flat pitch or stress on one word." },
  { h: "Practice mode", p: "Replay clips, guess the tone yourself, then compare. Learn to hear it on your own." },
];

export default function WhatWeBuild() {
  return (
    <Section id="build" eyebrow="What we will build" title={`${PROJECT_NAME} in six features`}>
      <div className="grid three">
        {FEATURES.map((f) => (
          <div className="card" key={f.h}>
            <h3>{f.h}</h3>
            <p>{f.p}</p>
            <span className="tag planned">We will build</span>
          </div>
        ))}
      </div>
    </Section>
  );
}
