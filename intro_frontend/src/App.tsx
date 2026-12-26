import { scenes } from "./scenes";
import Scene from "./Scene";

export default function App() {
  return (
    <>
      <Scene sections={scenes.length} />
      <main>
        {scenes.map((s) => (
          <section key={s.name} aria-label={s.name}><div>{s.body}</div></section>
        ))}
      </main>
    </>
  );
}
