export default function Hero() {
  return (
    <section id="top" className="mx-auto max-w-5xl px-6 pb-20 pt-16 md:pt-24">
      <div className="font-mono text-[0.72rem] lowercase tracking-widest text-moss">
        // role: software engineer · ai &amp; hri researcher
      </div>
      <h1 className="mt-5 font-display text-4xl leading-[1.08] tracking-tight text-ink sm:text-5xl md:text-6xl">
        Dhanvarshinie Rajan
      </h1>
      <p className="mt-6 max-w-2xl text-lg leading-relaxed text-ink-soft md:text-xl">
        I build and study software systems where requirements, AI, and people
        meet — from prompting frameworks that catch flawed specs before code
        ships, to a wrist-worn robot that makes language practice less
        intimidating.
      </p>
      <p className="mt-4 max-w-2xl text-sm leading-relaxed text-ink-soft">
        M.Sc. Software Engineering &amp; Management, Chalmers University of
        Technology and University of Gothenburg (2024–2026). Currently open to
        roles in AI/ML, software engineering, and applied research.
      </p>
      <div className="mt-9 flex flex-wrap items-center gap-4">
        <a
          href="#projects"
          className="rounded-full bg-ink px-5 py-2.5 font-mono text-[0.78rem] lowercase tracking-wide text-paper transition-opacity hover:opacity-85"
        >
          View projects
        </a>
        <a
          href="/files/Dhanvarshinie_Rajan_Resume.pdf"
          download
          className="rounded-full border border-ink/15 px-5 py-2.5 font-mono text-[0.78rem] lowercase tracking-wide transition-colors hover:border-moss hover:text-moss"
        >
          Download résumé
        </a>
        <a
          href="/files/Dhanvarshinie_Rajan_Thesis.pdf"
          download
          className="rounded-full border border-ink/15 px-5 py-2.5 font-mono text-[0.78rem] lowercase tracking-wide transition-colors hover:border-moss hover:text-moss"
        >
          Read thesis
        </a>
      </div>
    </section>
  );
}
