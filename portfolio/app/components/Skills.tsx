import Eyebrow from "./Eyebrow";
import { skills } from "../data";

export default function Skills() {
  return (
    <section id="skills" className="mx-auto max-w-5xl px-6 py-20">
      <Eyebrow>skills</Eyebrow>
      <h2 className="font-display text-3xl tracking-tight md:text-4xl">
        Tools of the trade
      </h2>

      <div className="mt-12 grid gap-8 sm:grid-cols-2">
        {skills.map((s) => (
          <div key={s.label} className="border-t border-line pt-5">
            <h3 className="tag-label">{s.label}</h3>
            <div className="mt-3 flex flex-wrap gap-2">
              {s.items.map((item) => (
                <span
                  key={item}
                  className="rounded-full border border-line bg-surface px-3 py-1.5 text-[0.82rem] text-ink-soft"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
