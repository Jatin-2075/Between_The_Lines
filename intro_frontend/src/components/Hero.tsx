import { PROJECT_NAME, TAGLINE } from "../config";

export default function Hero() {
  return (
    <section id="top" className="panel hero seen">
      <div className="inner">
        <span className="chip">Hackathon prototype</span>
        <h1>{PROJECT_NAME}</h1>
        <p className="lead">{TAGLINE}</p>
        <p className="sub">
          Is that person joking, showing off, being sarcastic, or serious? For people who find tone hard to read, we add a
          quiet label with a confidence score and the reason behind it.
        </p>
        <a className="btn" href="#problem">Scroll to see how</a>
        <div className="scroll-cue" aria-hidden="true">↓</div>
      </div>
    </section>
  );
}
