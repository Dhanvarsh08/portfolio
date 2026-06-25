import Eyebrow from "./Eyebrow";
import { experience } from "../data";

export default function Experience() {
  return (
    <section id="experience" className="mx-auto max-w-5xl px-6 py-20">
      <Eyebrow>experience</Eyebrow>
      <h2 className="font-display text-3xl tracking-tight md:text-4xl">
        Where I&apos;ve worked
      </h2>

      <div className="mt-12 space-y-10">
        {experience.map((e) => (
          <div
            key={e.org}
            className="grid gap-3 border-t border-line pt-6 md:grid-cols-[1fr_2fr] md:gap-10"
          >
            <div>
              <h3 className="font-display text-lg tracking-tight">{e.org}</h3>
              <p className="mt-1 text-sm text-ink-soft">{e.role}</p>
              <p className="mt-2 font-mono text-[0.72rem] lowercase text-moss">
                {e.date}
              </p>
              <p className="font-mono text-[0.72rem] lowercase text-ink-soft">
                {e.location}
              </p>
            </div>
            <ul className="space-y-2 text-[0.9rem] leading-relaxed text-ink-soft">
              {e.points.map((pt, idx) => (
                <li key={idx} className="flex gap-2">
                  <span className="text-moss">—</span>
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
