function About() {
  const skills = ["HTML", "CSS", "JavaScript", "MySQL"];

  return (
    <section className="section about" id="about">
      <div className="section-heading">
        <p className="section-label">GET TO KNOW ME</p>
        <h2>About Me</h2>
      </div>

      <div className="about-content">
        <div className="about-decoration">Q</div>

        <h3>Nice to meet you!</h3>

        <p>
          Halo! Saya Qeisya Nafiza Putri, mahasiswa Program Studi Sistem
          Informasi yang memiliki ketertarikan pada dunia teknologi, khususnya
          web development dan UI/UX design.
        </p>

        <p>
          Saya senang mempelajari hal baru, mengembangkan kemampuan di bidang
          teknologi, serta membuat tampilan website yang menarik dan mudah
          digunakan.
        </p>

        <div className="skills-section">
          <h3>My Skills</h3>

          <div className="skills">
            {skills.map((skill) => (
              <span className="skill-item" key={skill}>
                {skill}
              </span>
            ))}
          </div>
        </div>

        <p className="about-message">Always learning and improving!</p>
      </div>
    </section>
  );
}

export default About;
