import Eyebrow from "./Eyebrow";
import { projects } from "../data";

export default function Projects() {
  return (
    <section id="projects" className="mx-auto max-w-5xl px-6 py-20">
      <Eyebrow>projects</Eyebrow>
      <h2 className="font-display text-3xl tracking-tight md:text-4xl">
        Selected research &amp; engineering work
      </h2>

      <div className="mt-12 space-y-14">
        {projects.map((p, i) => (
          <article
            key={p.slug}
            className="grid gap-6 border-t border-line pt-8 md:grid-cols-[auto_1fr] md:gap-10"
          >
            <div className="font-mono text-[0.72rem] lowercase tracking-widest text-moss md:pt-1">
              0{i + 1} · {p.tag}
            </div>
            <div>
              <h3 className="font-display text-xl tracking-tight md:text-2xl">
                {p.title}
              </h3>
              <p className="mt-1 font-mono text-[0.74rem] text-ink-soft">
                {p.role} · {p.date}
              </p>
              <p className="mt-4 max-w-3xl text-[0.95rem] leading-relaxed text-ink-soft">
                {p.summary}
              </p>

              <details className="group mt-5">
                <summary className="cursor-pointer select-none font-mono text-[0.74rem] lowercase tracking-wide text-ink transition-colors hover:text-moss">
                  <span className="group-open:hidden">+ view approach &amp; findings</span>
                  <span className="hidden group-open:inline">− hide approach &amp; findings</span>
                </summary>
                <div className="mt-5 grid gap-6 md:grid-cols-2">
                  <div>
                    <h4 className="tag-label">approach</h4>
                    <ul className="mt-2 space-y-2 text-[0.9rem] leading-relaxed text-ink-soft">
                      {p.approach.map((a, idx) => (
                        <li key={idx} className="flex gap-2">
                          <span className="text-moss">—</span>
                          <span>{a}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h4 className="tag-label">key findings</h4>
                    <ul className="mt-2 space-y-2 text-[0.9rem] leading-relaxed text-ink-soft">
                      {p.findings.map((f, idx) => (
                        <li key={idx} className="flex gap-2">
                          <span className="text-gold">—</span>
                          <span>{f}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </details>

              <div className="mt-5 flex flex-wrap items-center gap-2">
                {p.tools.map((t) => (
                  <span
                    key={t}
                    className="rounded-full border border-line bg-surface px-3 py-1 font-mono text-[0.68rem] lowercase text-ink-soft"
                  >
                    {t}
                  </span>
                ))}
              </div>

              {"paperHref" in p && p.paperHref && (
                <a
                  href={p.paperHref}
                  download
                  className="mt-5 inline-block font-mono text-[0.74rem] lowercase tracking-wide text-moss underline underline-offset-3 hover:text-ink"
                >
                  ↓ download full paper
                </a>
              )}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
