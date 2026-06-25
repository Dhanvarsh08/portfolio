import Eyebrow from "./Eyebrow";

export default function Contact() {
  return (
    <section id="contact" className="mx-auto max-w-5xl px-6 py-20">
      <Eyebrow>contact</Eyebrow>
      <h2 className="font-display text-3xl tracking-tight md:text-4xl">
        Let&apos;s talk
      </h2>
      <p className="mt-5 max-w-xl text-base leading-relaxed text-ink-soft">
        I&apos;m currently looking for roles in AI/ML, software engineering,
        and applied research. The fastest way to reach me is by email.
      </p>

      <div className="mt-8 flex flex-wrap gap-4">
        <a
          href="mailto:varshinirajan0811@gmail.com"
          className="rounded-full bg-ink px-5 py-2.5 font-mono text-[0.78rem] lowercase tracking-wide text-paper transition-opacity hover:opacity-85"
        >
          varshinirajan0811@gmail.com
        </a>
        <a
          href="tel:+46724021401"
          className="rounded-full border border-ink/15 px-5 py-2.5 font-mono text-[0.78rem] lowercase tracking-wide transition-colors hover:border-moss hover:text-moss"
        >
          +46 724 021 401
        </a>
      </div>

      <div className="mt-6 flex flex-wrap gap-4">
        <a
          href="https://www.linkedin.com/"
          target="_blank"
          rel="noreferrer"
          className="font-mono text-[0.78rem] lowercase tracking-wide text-ink-soft underline underline-offset-3 hover:text-moss"
        >
          LinkedIn ↗
        </a>
        <a
          href="https://github.com/"
          target="_blank"
          rel="noreferrer"
          className="font-mono text-[0.78rem] lowercase tracking-wide text-ink-soft underline underline-offset-3 hover:text-moss"
        >
          GitHub ↗
        </a>
      </div>

      <div className="mt-10 flex flex-wrap gap-4 border-t border-line pt-8">
        <a
          href="/files/Dhanvarshinie_Rajan_Resume.pdf"
          download
          className="font-mono text-[0.74rem] lowercase tracking-wide text-moss underline underline-offset-3 hover:text-ink"
        >
          ↓ download résumé
        </a>
        <a
          href="/files/Dhanvarshinie_Rajan_Thesis.pdf"
          download
          className="font-mono text-[0.74rem] lowercase tracking-wide text-moss underline underline-offset-3 hover:text-ink"
        >
          ↓ download thesis
        </a>
      </div>

      <p className="mt-16 font-mono text-[0.7rem] lowercase text-ink-soft/70">
        Gothenburg, Sweden · open to relocation discussions
      </p>
    </section>
  );
}
