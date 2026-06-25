import Eyebrow from "./Eyebrow";
import { blogPosts } from "../data";

export default function Blog() {
  return (
    <section id="blog" className="mx-auto max-w-5xl px-6 py-20">
      <Eyebrow>writing</Eyebrow>
      <h2 className="font-display text-3xl tracking-tight md:text-4xl">
        Notes &amp; reflections
      </h2>

      {blogPosts.length === 0 ? (
        <div className="mt-10 rounded-2xl border border-dashed border-line p-10 text-center">
          <p className="font-mono text-[0.78rem] lowercase text-ink-soft">
            // nothing published yet — first post in progress
          </p>
          <p className="mt-2 text-sm text-ink-soft">
            Check back soon for reflections on the RAPF thesis findings and
            the HRI study.
          </p>
        </div>
      ) : (
        <div className="mt-10 grid gap-6 sm:grid-cols-2">
          {blogPosts.map((post) => (
            <a
              key={post.slug}
              href={`/blog/${post.slug}`}
              className="block rounded-2xl border border-line bg-surface p-6 transition-colors hover:border-moss"
            >
              <p className="font-mono text-[0.7rem] lowercase text-moss">
                {post.date}
              </p>
              <h3 className="mt-2 font-display text-lg tracking-tight">
                {post.title}
              </h3>
              <p className="mt-2 text-sm text-ink-soft">{post.summary}</p>
            </a>
          ))}
        </div>
      )}
    </section>
  );
}
