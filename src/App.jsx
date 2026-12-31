import Navbar from "./components/Navbar";

function App() {
  return (
    <>
      <Navbar />

      <main className="w-full">
        <section className="px-16 py-24">
          <p className="mb-4 text-2xl font-semibold">Hi, I’m Musa.</p>

          <h1 className="font-mono text-[88px] leading-none font-extrabold tracking-tight">
            <span className="text-primary">Frontend</span>
            <br />
            Developer.
          </h1>

          <p className="mt-6 w-136 text-xl leading-relaxed text-muted">
            I build interfaces with HTML, CSS, JavaScript, React and Tailwind
            CSS. I also know the basics of Express and Prisma.
          </p>

          <a
            href="#work"
            className="mt-8 inline-block rounded-xl bg-primary px-6 py-3 font-semibold text-background"
          >
            View work ↓
          </a>
        </section>
      </main>
    </>
  );
}

export default App;
