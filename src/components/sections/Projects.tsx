import { ArrowUpRight } from "lucide-react";
import { projects } from "@/data/portfolio";

export default function Projects() {
  return (
    <section className="section projects-section" id="projects">
      <div className="section-heading">
        <h2>Projects</h2>
        <p>
          Applications developed independently and as part of professional experience.
        </p>
      </div>
      <div className="project-list">
        {projects.map((project) => (
          <article className="project-row" key={project.slug}>
            <a className="project-preview" href={`/projects/${project.slug}`} aria-label={`View ${project.title}`}>
            </a>
            <div className="project-info">
              <div className="project-category">{project.category}</div>
              {project.status && <div className="status">{project.status}</div>}
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              <div className="tags">
                {project.stack.map((item) => <span key={item}>{item}</span>)}
              </div>
              <a className="case-link" href={`/projects/${project.slug}`}>
                View case study <ArrowUpRight size={16} />
              </a>
              <a className="case-link repository-link" href={project.repository} target="_blank" rel="noreferrer">
                GitHub repository <ArrowUpRight size={16} />
              </a>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
