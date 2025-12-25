import "./Portfolio.css";

function Projects() {
  const projects = [
    { name: "Portfolio Website", tech: "React, CSS" },
    { name: "Movie Search App", tech: "React, API" },
    { name: "Shopping Cart", tech: "Context API" },
  ];

  return (
    <section className="section">
      <h2>Projects</h2>
      {projects.map((project, index) => (
        <div key={index} className="card">
          <h3>{project.name}</h3>
          <p>Technologies: {project.tech}</p>
        </div>
      ))}
    </section>
  );
}

export default Projects;
