import Eyebrow from "./Eyebrow";

export default function About() {
  return (
    <section id="about" className="mx-auto max-w-5xl px-6 py-20">
      <Eyebrow>about</Eyebrow>
      <h2 className="font-display text-3xl tracking-tight md:text-4xl">
        Specs, models, and the people in between
      </h2>
      <div className="mt-8 grid gap-10 md:grid-cols-[1.4fr_1fr]">
        <div className="space-y-5 text-base leading-relaxed text-ink-soft">
          <p>
            I&apos;m a software engineer with a research-oriented background
            in Software Engineering and Management from Chalmers University
            of Technology and the University of Gothenburg. My work sits at
            the intersection of artificial intelligence, requirements
            engineering, and human-centred design — I&apos;m drawn to
            questions about how we make AI systems more reliable, more
            aligned with real-world needs, and more genuinely useful to the
            people who interact with them.
          </p>
          <p>
            My master&apos;s thesis,{" "}
            <em className="font-display italic">
              A Requirements-Aware Prompting Framework for LLM-Based Code
              Generation (RAPF)
            </em>
            , explored how grounding prompts in formal requirements
            engineering principles (ISO/IEC/IEEE 29148:2018) can improve the
            quality and reliability of LLM-generated code. Using a Design
            Science Research methodology, I evaluated the framework across
            multiple datasets and large language models, combining
            quantitative rigour with practical software engineering insight.
          </p>
          <p>
            Beyond my thesis, I co-authored a Human-Robot Interaction study
            investigating how humour and non-verbal communication shape user
            engagement with a portable, wearable language-learning robot. I
            also work on applied machine learning problems outside the LLM
            space, including benchmarking spatial data-splitting strategies
            for satellite-image segmentation.
          </p>
          <p>
            What ties this together is a consistent curiosity: how do we
            build AI systems that are trustworthy, well-specified, and
            genuinely engaging for the humans who use them?
          </p>
        </div>
        <dl className="space-y-6 self-start rounded-2xl border border-line bg-surface p-6 font-mono text-[0.82rem]">
          <div>
            <dt className="tag-label">education</dt>
            <dd className="mt-1 text-ink-soft">
              M.Sc. Software Engineering &amp; Management
              <br />
              Chalmers / Univ. of Gothenburg, 2024–2026
            </dd>
          </div>
          <div>
            <dt className="tag-label">based in</dt>
            <dd className="mt-1 text-ink-soft">Gothenburg, Sweden</dd>
          </div>
          <div>
            <dt className="tag-label">languages</dt>
            <dd className="mt-1 text-ink-soft">English (fluent) · Swedish (A1)</dd>
          </div>
          <div>
            <dt className="tag-label">status</dt>
            <dd className="mt-1 text-ink-soft">
              Open to AI/ML &amp; software engineering roles
              <br />
              No visa sponsorship required
            </dd>
          </div>
        </dl>
      </div>
    </section>
  );
}
