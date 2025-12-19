import "./Projects.css";

function Projects() {
  return (
    <section className="projects-section" id="projects">
      <h2 className="section-title">Projects</h2>

      <div className="projects-grid">
        <div className="project-card">
          <h3>Portfolio Website</h3>
          <p>React based modern personal portfolio.</p>
         
        </div>

        <div className="project-card">
          <h3>Weather App</h3>
          <p>Weather app using API & React.</p>
        </div>

        <div className="project-card">
          <h3>Todo App</h3>
          <p>Simple todo app with state management.</p>
        </div>
      </div>
    </section>
  );
}

export default Projects;

