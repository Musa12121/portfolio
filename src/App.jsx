import Navbar from "./components/Navbar";
import fabricVideo from "./assets/wireframe-fabric.mp4";
import fabricImage from "./assets/wireframe-fabric.webp";
import Projects from "./components/Projects";

function App() {
  return (
    <>
      <Navbar />

      <main className="w-full">
        <section className="relative overflow-hidden px-16 py-24">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-5 right-10 -z-10 h-130 w-4xl"
          >
            <img
              src={fabricImage}
              alt=""
              className="h-full w-full object-cover"
            />

            <video
              src={fabricVideo}
              poster={fabricImage}
              className="absolute inset-0 h-full w-full object-cover motion-reduce:hidden"
              autoPlay
              muted
              loop
              playsInline
            />
          </div>
          <p className="mb-4 text-2xl font-semibold">Hi, I’m Musa.</p>

          <h1 className="font-mono text-[88px] leading-none font-extrabold tracking-tight">
            <span className="hero-typing relative inline-block tracking-normal text-primary">
              <span className="inline-block">Frontend</span>
            </span>{" "}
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
        <Projects/>
      </main>
    </>
  );
}

export default App;
