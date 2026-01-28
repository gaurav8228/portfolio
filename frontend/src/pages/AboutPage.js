import React from "react";

function AboutPage() {
  return (
    <div id="about" className="container my-5">
      <div className="row align-items-center g-5">
        {/* HEADING */}
        <div className="text-center mt-5">
          <h2 className="fw-bold">About Me</h2>
          <p>A quick snapshot of who I am and what I do</p>
        </div>

        {/* LEFT: ABOUT TEXT */}
        <div className="col-md-7 p-5">
          <p className="fs-5">
            I'm <strong>Gaurav</strong>, a final-year Information Technology
            student and MERN Stack Developer with a strong interest in backend
            development. I enjoy building scalable web applications and writing
            clean, efficient logic using Java.
          </p>

          <p className="fs-5">
            My journey started with a Diploma in Computer Science, which helped
            me build a strong foundation in programming and problem-solving.
            Currently, I’m focused on improving my backend skills, DSA, and
            preparing for internships and full-time roles in product-based or
            service-based companies.
          </p>
        </div>

        {/* RIGHT: STATS */}
        <div className="col-md-5">
          <div className="row g-4">
            <div className="col-6">
              <div className="p-4 border rounded-4 text-center shadow-sm">
                <h3 className="fw-bold text-primary">10+</h3>
                <p className="mb-0">Projects Built</p>
              </div>
            </div>

            <div className="col-6">
              <div className="p-4 border rounded-4 text-center shadow-sm">
                <h3 className="fw-bold text-primary">300+</h3>
                <p className="mb-0">DSA Problems</p>
              </div>
            </div>

            <div className="col-6">
              <div className="p-4 border rounded-4 text-center shadow-sm">
                <h3 className="fw-bold text-primary">MERN</h3>
                <p className="mb-0">Tech Stack</p>
              </div>
            </div>

            <div className="col-6">
              <div className="p-4 border rounded-4 text-center shadow-sm">
                <h3 className="fw-bold text-primary">Java</h3>
                <p className="mb-0">Backend</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AboutPage;
