import React from "react";
import {
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaReact,
  FaBootstrap,
  FaNodeJs,
  FaJava,
  FaPhp,
  FaDatabase,
  FaGitAlt,
  FaGithub,
  FaTools,
} from "react-icons/fa";

function SkillsPage() {
  return (
    <section className="container my-5 mt-5 p-5">
      <div className="text-center mb-5">
        <h2>Technical Skills</h2>
        <p className="text-muted">
          Technologies and tools I use to build modern applications
        </p>
      </div>

      <div className="row g-4">
        {/* Frontend */}
        <div className="col-lg-3 col-md-6">
          <div className="skill-category">
            <h5 className="mb-4 text-primary">Frontend</h5>

            <div className="skill-mini-card">
              <FaHtml5 className="text-danger" />
              <span>HTML5</span>
            </div>

            <div className="skill-mini-card">
              <FaCss3Alt className="text-primary" />
              <span>CSS3</span>
            </div>

            <div className="skill-mini-card">
              <FaJs className="text-warning" />
              <span>JavaScript</span>
            </div>

            <div className="skill-mini-card">
              <FaReact className="text-info" />
              <span>React</span>
            </div>

            <div className="skill-mini-card">
              <FaBootstrap className="text-purple" />
              <span>Bootstrap</span>
            </div>
          </div>
        </div>

        {/* Backend */}
        <div className="col-lg-3 col-md-6">
          <div className="skill-category">
            <h5 className="mb-4 text-primary">Backend</h5>

            <div className="skill-mini-card">
              <FaNodeJs className="text-success" />
              <span>Node.js</span>
            </div>

            <div className="skill-mini-card">
              <FaNodeJs className="text-secondary" />
              <span>Express.js</span>
            </div>

            <div className="skill-mini-card">
              <FaJava className="text-warning" />
              <span>Java</span>
            </div>

            <div className="skill-mini-card">
              <FaJs className="text-warning" />
              <span>JavaScript</span>
            </div>

            <div className="skill-mini-card">
              <FaPhp className="text-primary" />
              <span>PHP</span>
            </div>
          </div>
        </div>

        {/* Database */}
        <div className="col-lg-3 col-md-6">
          <div className="skill-category">
            <h5 className="mb-4 text-primary">Database</h5>

            <div className="skill-mini-card">
              <FaDatabase className="text-success" />
              <span>MongoDB</span>
            </div>

            <div className="skill-mini-card">
              <FaDatabase className="text-info" />
              <span>MySQL</span>
            </div>
          </div>
        </div>

        {/* Tools */}
        <div className="col-lg-3 col-md-6">
          <div className="skill-category">
            <h5 className="mb-4 text-primary">Tools</h5>

            <div className="skill-mini-card">
              <FaGitAlt className="text-danger" />
              <span>Git</span>
            </div>

            <div className="skill-mini-card">
              <FaGithub />
              <span>GitHub</span>
            </div>

            <div className="skill-mini-card">
              <FaTools className="text-warning" />
              <span>Postman</span>
            </div>

            <div className="skill-mini-card">
              <FaTools className="text-primary" />
              <span>VS Code</span>
            </div>

            <div className="skill-mini-card">
              <FaTools className="text-secondary" />
              <span>IntelliJ IDEA</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default SkillsPage;
