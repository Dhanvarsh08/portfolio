import Header from "./components/Header";
import Hero from "./components/Hero";
import About from "./components/About";
import Projects from "./components/Projects";
import Experience from "./components/Experience";
import Skills from "./components/Skills";
import Blog from "./components/Blog";
import Contact from "./components/Contact";

export default function Home() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <Hero />
        <About />
        <Projects />
        <Experience />
        <Skills />
        <Blog />
        <Contact />
      </main>
      <footer className="border-t border-line px-6 py-8 text-center font-mono text-[0.68rem] lowercase text-ink-soft/70">
        built by dhanvarshinie rajan · {new Date().getFullYear()}
      </footer>
    </>
  );
}
