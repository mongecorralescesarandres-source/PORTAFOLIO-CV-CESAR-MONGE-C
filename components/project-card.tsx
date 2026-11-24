import { ArrowUpRight, Network, ShieldCheck, Cable, FlaskConical } from "lucide-react";
const icons = [Network, ShieldCheck, Cable, FlaskConical];
export function ProjectCard({ project, index }: { project: any; index: number }) {
  const Icon = icons[index % icons.length];
  return <article className="project-card">
    <div className="project-top"><span className="project-number">{project.number} / {project.category}</span><span className="project-icon"><Icon size={19}/></span></div>
    <h3>{project.title}</h3><p>{project.description}</p>
    <ul>{project.outcomes.map((item: string) => <li key={item}>{item}</li>)}</ul>
    <div className="tag-list">{project.stack.map((tag: string) => <span key={tag}>{tag}</span>)}</div>
    {project.note && <small className="confidential-note">{project.note}</small>}
    <span className="card-arrow"><ArrowUpRight size={18}/></span>
  </article>;
}
