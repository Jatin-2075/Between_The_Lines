import Section from "./Section";
import { GITHUB_URL, PROJECT_NAME, TEAM } from "../config";

export default function Roadmap() {
  return (
    <Section id="next" eyebrow="What comes next" title="From hackathon prototype to something people can rely on">
      <div className="grid three">
        <div className="card"><h3>Hackathon</h3><p>A small labelled tone set, the four-way comparison, and an offline demo on recorded clips.</p></div>
        <div className="card"><h3>Next</h3><p>A larger labelled set, a phone prototype, and a study with volunteers to see if it truly helps.</p></div>
        <div className="card"><h3>Later</h3><p>Live tags, more tones and per-culture tuning, only if the study supports it.</p></div>
      </div>
      <footer className="foot">
        <p>{PROJECT_NAME} by {TEAM}</p>
        <a className="btn" href={GITHUB_URL} target="_blank" rel="noreferrer">View the code</a>
      </footer>
    </Section>
  );
}
