export default function ProjectCard({ title, image, text, role, tech, link }) {
  return (
    <article className="project">
      <h3>{title}</h3>
      <img src={image} alt={`${title} screen`} className="project-shot" />
      <p>{text}</p>
      {role && <p><strong>My role:</strong> {role}</p>}
      <p><strong>Built with:</strong> {tech}</p>
      <a href={link} target="_blank" rel="noopener">View code</a>
    </article>
  );
}