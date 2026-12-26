import { useState, type ReactNode } from "react";

const tones = [
  ["Joking", "#ffd166", "Inviting the listener to laugh with them."],
  ["Sarcastic", "#9b7bff", "Meaning something other than, often opposite to, the words."],
  ["Showing off", "#ff5c8f", "Drawing attention to their own success or skill."],
  ["Serious", "#3dd6f5", "Sincere and direct, with no play intended."],
  ["Annoyed", "#ff7a59", "Irritated by a person or situation."],
  ["Unsure", "#bab5d6", "The evidence is too weak, so no tone is claimed."],
] as const;

function TonePicker() {
  const [i, setI] = useState(1);
  return (
    <>
      <div className="chips">
        {tones.map(([name, color], n) => (
          <button key={name} aria-pressed={n === i} style={{ ["--c" as string]: color }} onClick={() => setI(n)}>{name}</button>
        ))}
      </div>
      <p aria-live="polite">{tones[i][2]}</p>
    </>
  );
}

const List = ({ items }: { items: [string, string][] }) => (
  <dl>{items.map(([t, d]) => <div key={t}><dt>{t}</dt><dd>{d}</dd></div>)}</dl>
);

export const scenes: { name: string; body: ReactNode }[] = [
  { name: "Intro", body: <>
    <h1>Between the Lines</h1>
    <p className="lead">A tone-aware assistant that helps you tell whether a speaker is joking, showing off, sarcastic or serious.</p>
    <p>Extends CS671 P7, “Who is talking to me?” (Ego4D). This is a proposal: no model has been trained or evaluated yet.</p>
    <p className="hint">Scroll to move through the conversation.</p>
  </> },
  { name: "Problem", body: <>
    <h2>In a new culture, the words are easy. The tone isn’t.</h2>
    <blockquote>“Wow, you’re early.”</blockquote>
    <p>A joke, a dig, or meant seriously? Our first users are students who recently moved and are learning local humour in a second language. How often this happens is still to be shown, so interviews come first.</p>
  </> },
  { name: "How it works", body: <>
    <h2>Three signals in, one honest answer out</h2>
    <div className="flow">
      <ul><li>Face and gaze</li><li>Voice pitch and pace</li><li>Word meaning</li></ul>
      <div className="orb">Fusion head<small>the only part we train</small></div>
    </div>
    <p>Encoders are pre-trained and frozen. If confidence is low, the answer is “unsure”.</p>
  </> },
  { name: "The label", body: <>
    <h2>One quiet label, not a lecture</h2>
    <p>Five tones and an “unsure” option. It does not suggest replies. Pick one to see its draft meaning.</p>
    <TonePicker />
  </> },
  { name: "Experiment", body: <>
    <h2>Does combining signals actually help?</h2>
    <p>Text only, audio only, video only and fusion, on the same test clips. If fusion doesn’t win, we report that.</p>
    <List items={[
      ["Data", "Ego4D clips, tone-labelled by three annotators."],
      ["Accuracy", "Macro-F1, compared with annotator agreement."],
      ["Trust", "Calibration error and a reliability plot."],
      ["Abstaining", "Share skipped, and accuracy on the rest."],
    ]} />
  </> },
  { name: "Risks", body: <>
    <h2>Tone is subjective, so risks shape the design</h2>
    <List items={[
      ["Contested science", "Faces don’t map reliably to feelings (Barrett et al., 2019)."],
      ["Culture", "Test varied speakers and report per group."],
      ["Privacy", "Opt-in, on-device where possible, never hidden."],
      ["Regulation", "EU rules restrict emotion recognition at work and school."],
    ]} />
  </> },
  { name: "Next steps", body: <>
    <h2>Start with one group, then learn</h2>
    <ol><li>Interview students</li><li>Pilot the labels</li><li>Run the comparison</li><li>Test with volunteers</li></ol>
    <p>We stop if students rarely have this problem, or would not accept a tool that reads other people.</p>
  </> },
];
