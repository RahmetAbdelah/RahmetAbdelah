export default function Education() {
  return (
    <section className="section education-section" id="education">
      <div className="education-grid">
        <div>
          <h2>Education and training</h2>
        </div>
        <div className="education-list">
          <article>
            <div className="education-type">University</div>
            <h3>Addis Ababa Science and Technology University</h3>
            <p>Bachelor of Science in Software Engineering</p>
            <span>2023/2024 Academic Year — Currently pursuing</span>
          </article>
          <article>
            <div className="education-type">Professional training</div>
            <h3>IBT College of Canada</h3>
            <p>Full-Stack Software Engineering · Quality Assurance (QA)</p>
          </article>
          <article>
            <div className="education-type">Professional training</div>
            <h3>INSA — Ethiopian Information Security Institute</h3>
            <p>Software Development Training</p>
          </article>
        </div>
      </div>
    </section>
  );
}
