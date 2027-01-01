import ProjectCard from "./ProjectCard";
import projects from "../data/projects";

function Projects() {
  return (
    <section id="work" className="px-16 pb-24">
      <div className="border-t border-border pt-10">
        <h2 className="mb-10 text-5xl font-bold tracking-tight">
          Selected work
        </h2>

        <div className="grid grid-cols-2 gap-x-8 gap-y-14">
          {projects.map((project) => (
            <ProjectCard
              key={project.id}
              title={project.title}
              description={project.description}
              image={project.image}
              link={project.link}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;
