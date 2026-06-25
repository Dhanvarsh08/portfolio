const links = [
  { href: "#about", label: "About" },
  { href: "#projects", label: "Projects" },
  { href: "#experience", label: "Experience" },
  { href: "#skills", label: "Skills" },
  { href: "#contact", label: "Contact" },
];

export default function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-line/80 bg-paper/90 backdrop-blur-sm">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
        <a href="#top" className="font-display text-lg tracking-tight">
          D. Rajan
        </a>
        <nav className="hidden gap-7 md:flex">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="font-mono text-[0.78rem] lowercase tracking-wide text-ink-soft transition-colors hover:text-moss"
            >
              {l.label}
            </a>
          ))}
        </nav>
        <a
          href="/files/Dhanvarshinie_Rajan_Resume.pdf"
          download
          className="rounded-full border border-ink/15 px-4 py-1.5 font-mono text-[0.72rem] lowercase tracking-wide transition-colors hover:border-moss hover:text-moss"
        >
          Résumé ↓
        </a>
      </div>
    </header>
  );
}
