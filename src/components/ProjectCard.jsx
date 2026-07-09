import Link from 'next/link';

export default function ProjectCard({ project }) {
  return (
    <article className="project-card">
      <div className="project-image">
        <img src={project.image} alt={project.title} loading="lazy" />
        <span>{project.category}</span>
      </div>
      <div className="project-body">
        <h3>{project.title}</h3>
        <p>{project.description}</p>
        <div className="tag-row">
          {project.tools.map((tool) => <small key={tool}>{tool}</small>)}
        </div>
        <Link href={project.href} className="text-link">View Project</Link>
      </div>
    </article>
  );
}
