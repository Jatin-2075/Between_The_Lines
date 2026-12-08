import type { ReactNode } from "react";
import { useReveal } from "../hooks";

interface Props {
  id: string;
  eyebrow: string;
  title: string;
  children: ReactNode;
}

export default function Section({ id, eyebrow, title, children }: Props) {
  const { ref, seen } = useReveal<HTMLElement>();
  return (
    <section id={id} ref={ref} className={`panel ${seen ? "seen" : ""}`}>
      <div className="inner">
        <p className="eyebrow">{eyebrow}</p>
        <h2>{title}</h2>
        {children}
      </div>
    </section>
  );
}
