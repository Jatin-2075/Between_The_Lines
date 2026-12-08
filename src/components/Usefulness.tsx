import Section from "./Section";

export default function Usefulness() {
  return (
    <Section id="useful" eyebrow="Why it matters" title="A quiet helper for the moments words do not explain">
      <div className="grid four">
        <div className="card"><h3>Hard-to-read cues</h3><p>For people who find social cues difficult or anxious in conversation. A calm second opinion, with no medical claim.</p></div>
        <div className="card"><h3>New culture or language</h3><p>Students and newcomers learning how humour and politeness work in a new place.</p></div>
        <div className="card"><h3>Hearing-impaired users</h3><p>Captions show words but not tone. A label can add the missing signal.</p></div>
        <div className="card"><h3>Anyone practising</h3><p>Practice mode trains your own ear for tone, for interviews and everyday talk.</p></div>
      </div>
      <div className="limits">
        <h3>Honest limits</h3>
        <p>
          Tone is subjective, and research suggests faces do not always show what a person feels. So we show a probability
          and the reasons, never a verdict, and we say unsure when signals disagree. Tone differs across cultures, so we
          will test on varied speakers. It is opt-in and meant for personal help, not for monitoring staff or students, and
          accuracy has not been measured yet.
        </p>
      </div>
    </Section>
  );
}
