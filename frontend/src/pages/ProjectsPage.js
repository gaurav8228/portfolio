import React from "react";
import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";

function ProjectsPage() {
  return (
    <section className="container my-5 p-5">
      <div className="text-center mb-5">
        <h2>Projects</h2>
        <p className="text-muted">
          Some of the real-world applications I have built
        </p>
      </div>

      <div className="row g-4">
        {/* Project 1 */}
        <div className="col-md-4 col-sm-12">
          <div className="project-card">
            <img
              src="/media/images/videocall.jpg"
              alt="Video Meet App"
              className="project-img"
            />
            <h5>Video Meet Application</h5>
            <p className="project-desc">
              A real-time video conferencing web app with room-based meetings
              and peer-to-peer communication.
            </p>

            <div className="tech-stack">
              <span>MERN</span>
              <span>WebRTC</span>
              <span>Socket.io</span>
            </div>

            <div className="project-links">
              <a href="https://github.com/gaurav8228/VideoCall" target="_blank" rel="noreferrer">
                <FaGithub /> Code
              </a>
              <a href="https://videocallfrontend-xiuf.onrender.com" target="_blank" rel="noreferrer">
                <FaExternalLinkAlt /> Live
              </a>
            </div>
          </div>
        </div>

        {/* Project 2 */}
        <div className="col-md-4 col-sm-12">
          <div className="project-card">
            <img
              src="/media/images/trading.jpg"
              alt="Video Meet App"
              className="project-img"
            />
            <h5>Zenvix Trading Platform</h5>
            <p className="project-desc">
              A trading platform UI with authentication, market dashboards,
              and simulated trading workflows.
            </p>

            <div className="tech-stack">
              <span>React</span>
              <span>Node.js</span>
              <span>MongoDB</span>
            </div>

            <div className="project-links">
              <a href="https://github.com/gaurav8228/Zentex" target="_blank" rel="noreferrer">
                <FaGithub /> Code
              </a>
              <a href="https://zentex-ui.onrender.com" target="_blank" rel="noreferrer">
                <FaExternalLinkAlt /> Live
              </a>
            </div>
          </div>
        </div>

        {/* Project 3 */}
        <div className="col-md-4 col-sm-12">
          <div className="project-card">
            <img
              src="/media/images/cheetsheet.jpg"
              alt="Video Meet App"
              className="project-img"
            />
            <h5>CheatSheet Compiler</h5>
            <p className="project-desc">
              A Java-based application to create, manage, and organize coding
              cheat sheets efficiently.
            </p>

            <div className="tech-stack">
              <span>Java</span>
              <span>JavaFX</span>
              <span>MySQL</span>
            </div>

            <div className="project-links">
              <a href="/" target="_blank" rel="noreferrer">
                <FaGithub /> Code
              </a>
              <a href="/" target="_blank" rel="noreferrer">
                <FaExternalLinkAlt /> Live
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default ProjectsPage;
