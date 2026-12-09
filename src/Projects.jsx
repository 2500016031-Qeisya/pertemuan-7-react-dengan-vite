const projects = [
  {
    number: "01",
    category: "Web Development",
    title: "JEOMAR CAFE",
    description:
      "Website pemesanan makanan dan minuman untuk memudahkan pelanggan melihat menu dan melakukan pemesanan.",
    image: "/images/jeomar-cafe.png",
  },
  {
    number: "02",
    category: "Web Development",
    title: "TNTech - War Cuti",
    description:
      "Website simulasi perebutan kuota cuti untuk membandingkan transaksi aman dan race condition melalui pengujian pengguna secara bersamaan.",
    image: "/images/war-cuti.png",
  },
  {
    number: "03",
    category: "Web Development",
    title: "Personal Portfolio",
    description:
      "Website portfolio pribadi menggunakan HTML, Tailwind CSS, dan JavaScript untuk menampilkan profil, keterampilan, dan proyek.",
    image: "/images/portfolio.png",
  },
];

function Projects() {
  return (
    <section className="section projects" id="projects">
      <div className="section-heading">
        <p className="section-label">PORTFOLIO</p>
        <h2>My Recent Work</h2>
        <p>Some projects that I have worked on.</p>
      </div>

      <div className="project-grid">
        {projects.map((project) => (
          <div className="project-card" key={project.number}>
            <div className="project-image">
              <img src={project.image} alt={project.title} />
            </div>

            <div className="project-info">
              <span className="project-number">PROJECT {project.number}</span>

              <p className="project-category">{project.category}</p>

              <h3>{project.title}</h3>

              <p className="project-description">{project.description}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Projects;
