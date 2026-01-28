import React from "react";
import { FaGraduationCap } from "react-icons/fa";

function EducationPage() {
  return (
    <section className="container my-5 p-5">
      <div className="text-center mb-5">
        <h2>Education</h2>
        <p className="text-muted">
          My academic background and qualifications
        </p>
      </div>

      <div className="education-wrapper">
        {/* BE */}
        <div className="education-card">
          <div className="education-icon">
            <FaGraduationCap />
          </div>

          <div className="education-content">
            <h5>Bachelor of Engineering (B.E) – Information Technology</h5>
            <p className="text-muted mb-1">
              JSPM’s BSIOTR, Pune
            </p>
            <p className="education-meta">
              2024 – 2027 (Pursuing) | CGPA: 7.50
            </p>
          </div>
        </div>

        {/* Diploma */}
        <div className="education-card">
          <div className="education-icon">
            <FaGraduationCap />
          </div>

          <div className="education-content">
            <h5>Diploma in Computer Science</h5>
            <p className="text-muted mb-1">
              Dr. N. J. Paulbudhe Polytechnic, Ahmednagar
            </p>
            <p className="education-meta">
              Passed in 2024 | Percentage: 86.74%
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default EducationPage;
