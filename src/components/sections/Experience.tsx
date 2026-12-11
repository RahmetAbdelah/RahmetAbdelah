const experience = [
  {
    company: "MavenAI PLC",
    role: "Frontend Developer",
    duration: "2 Months",
    description: "Frontend development experience involving the implementation of user-facing application interfaces.",
  },
  {
    company: "Dream More Company",
    role: "Full-Stack Developer",
    duration: "3 Months",
    description: "Full-stack development experience involving both frontend and backend software development.",
  },
  {
    company: "INSA",
    role: "Software Developer",
    duration: "",
    description: "Software development experience involving practical software development work at the Ethiopian Information Network Security Administration.",
  },
];

export default function Experience() {
  return (
    <section className="section" id="experience">
      <div className="section-heading">
        <h2>Work experience</h2>
      </div>
      <div className="timeline">
        {experience.map((item, index) => (
          <article className="timeline-item" key={item.company}>
            <div className="timeline-index">0{index + 1}</div>
            <div className="timeline-main">
              <div className="timeline-title">
                <h3>{item.company}</h3>
                {item.duration && <span>{item.duration}</span>}
              </div>
              <h4>{item.role}</h4>
              <p>{item.description}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
