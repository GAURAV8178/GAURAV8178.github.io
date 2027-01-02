export default function ProjectCard({ title, image, text, role, tech, link, details }) {
  return (
    <article className="project">
      <h3>{title}</h3>
      <img src={image} alt={`${title} screen`} className="project-shot" />
      <p>{text}</p>
      {role && <p><strong>My role:</strong> {role}</p>}
      <p><strong>Built with:</strong> {tech}</p>
            <details>
        <summary>Read the case study</summary>
        <ul>
          {details.map((point) => <li key={point}>{point}</li>)}
        </ul>
      </details>
      <a href={link} target="_blank" rel="noopener">View code</a>
    </article>
  );
}