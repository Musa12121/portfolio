import { ArrowUpRight } from "lucide-react";

function Navbar() {
  return (
    <nav className="flex w-full items-center justify-between px-6 py-6 md:px-16">
      <a
        href="#"
        aria-label="Home"
        className="font-mono text-3xl leading-none font-extrabold tracking-tight text-primary sm:text-4xl"
      >
        {"<M/>"}
      </a>

      <ul className="hidden items-center gap-12 text-lg font-medium md:flex">
        <li>
          <a href="#work">Work</a>
        </li>

        <li>
          <a
            href="https://github.com/Musa12121"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1"
          >
            GitHub
            <ArrowUpRight size={20} />
          </a>
        </li>

        <li>
          <a
            href="https://www.linkedin.com/in/musa-budaqov-080463356"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1"
          >
            LinkedIn
            <ArrowUpRight size={20} />
          </a>
        </li>

        <li>
          <a
            href="mailto:musabudaqov6@gmail.com"
            className="flex items-center gap-1"
          >
            Email
            <ArrowUpRight size={20} />
          </a>
        </li>
      </ul>
    </nav>
  );
}

export default Navbar;
