import { ArrowUpRight } from "lucide-react";

function ProjectCard({ title, description, image, link }) {
  return (
    <article>
      <a
        href={link}
        target="_blank"
        rel="noopener noreferrer"
        className="group block rounded-xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
      >
        <div className="overflow-hidden rounded-xl">
          <img
            src={image}
            alt={`${title} preview`}
            loading="lazy"
            className="aspect-1366/607 w-full h-full object-cover object-[center_20%] transition-transform duration-300 ease-out motion-safe:group-hover:scale-103"
          />
        </div>

        <div className="mt-5 flex items-center gap-2 transition-colors duration-200 group-hover:text-primary">
          <h3 className="text-2xl font-semibold">{title}</h3>

          <ArrowUpRight
            size={24}
            className="transition-transform duration-200 ease-out motion-safe:group-hover:translate-x-1 motion-safe:group-hover:-translate-y-1"
          />
        </div>

        <p className="mt-2 text-lg text-muted">{description}</p>
      </a>
    </article>
  );
}

export default ProjectCard;
