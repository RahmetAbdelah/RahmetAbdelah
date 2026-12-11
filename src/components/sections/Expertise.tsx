const groups = [
  ["Programming Languages", ["Java", "JavaScript", "TypeScript", "PHP", "Go"]],
  ["Frontend Development", ["React", "Next.js", "Flutter"]],
  ["Backend Development", ["Spring Boot", "PHP", "Go", "Node.js"]],
  ["Databases", ["PostgreSQL", "MySQL"]],
  ["Developer Tools", ["Git", "GitHub", "Postman"]],
  ["Engineering Knowledge", ["Full-Stack Development", "REST API Development", "Database Design", "Responsive Web Development", "Software Testing", "Quality Assurance"]],
] as const;

export default function Expertise() {
  return (
    <section className="section" id="expertise">
      <div className="section-heading">
        <h2>Technical skills</h2>
        <p>Languages, frameworks, and engineering skills.</p>
      </div>
      <div className="skills-grid">
        {groups.map(([title, items], index) => (
          <article className="skill-group" key={title}>
            <div className="skill-number">0{index + 1}</div>
            <h3>{title}</h3>
            <ul>
              {items.map((item) => <li key={item}>{item}</li>)}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}
