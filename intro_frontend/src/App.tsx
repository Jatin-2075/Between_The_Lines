import { useMemo } from "react";
import Hero from "./components/Hero";
import Problem from "./components/Problem";
import WhatWeBuild from "./components/WhatWeBuild";
import HowItWorks from "./components/HowItWorks";
import LiveDemo from "./components/LiveDemo";
import Usefulness from "./components/Usefulness";
import Roadmap from "./components/Roadmap";
import { useActiveSection } from "./hooks";
import { PROJECT_NAME } from "./config";

const NAV = [
  { id: "top", label: "Intro" },
  { id: "problem", label: "Problem" },
  { id: "build", label: "What we build" },
  { id: "how", label: "How" },
  { id: "demo", label: "Preview" },
  { id: "useful", label: "Why it matters" },
  { id: "next", label: "Next" },
];

export default function App() {
  const ids = useMemo(() => NAV.map((n) => n.id), []);
  const active = useActiveSection(ids);
  return (
    <>
      <header className="topbar">{PROJECT_NAME}</header>
      <nav className="dots" aria-label="Sections">
        {NAV.map((n) => (
          <a key={n.id} href={`#${n.id}`} className={active === n.id ? "on" : ""} aria-label={n.label} title={n.label} />
        ))}
      </nav>
      <main>
        <Hero />
        <Problem />
        <WhatWeBuild />
        <HowItWorks />
        <LiveDemo />
        <Usefulness />
        <Roadmap />
      </main>
    </>
  );
}
