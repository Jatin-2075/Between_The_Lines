import Section from "./Section";

const CASES = [
  { q: "A compliment or a dig?", p: "A classmate says \"great presentation\" with a smile. The same words can mean praise or mockery." },
  { q: "Relaxed or a warning?", p: "A manager says \"take your time\". Tone decides whether you are fine or already late." },
  { q: "A joke or an insult?", p: "A friend teases you in front of others. Laugh along, or take offence?" },
  { q: "A fact or a brag?", p: "Someone mentions their rank in the class. Is it information, or showing off?" },
];

export default function Problem() {
  return (
    <Section id="problem" eyebrow="The problem" title="Meaning hides in the voice, the face and the timing">
      <p className="body">
        Words carry only part of a message. Many people find it hard to read the rest: someone new to a culture or language,
        someone shy or anxious, someone who finds social cues difficult, someone who cannot hear the voice. Misreading tone
        costs friendships, confidence and opportunities, and there is no everyday tool that helps.
      </p>
      <div className="grid four">
        {CASES.map((c) => (
          <div className="card" key={c.q}>
            <h3>{c.q}</h3>
            <p>{c.p}</p>
          </div>
        ))}
      </div>
    </Section>
  );
}
