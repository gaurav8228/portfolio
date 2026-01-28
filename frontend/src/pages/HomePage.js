import React from "react";
import { ReactTyped } from "react-typed";
function HomePage() {
  return (
    <div className="container ">
      <div className="row align-items-center mt-5 p-5">
        <div className="col-md-6 mt-5 col-sm-12">
          <h1>Hi, I'm Gaurav 👋</h1>
          <h4 className="text-primary mt-3">
            <ReactTyped
              strings={[
                "Software Engineer",
                "MERN Developer | JAVA Developer",
                "Problem Solver",
              ]}
              typeSpeed={60}
              backSpeed={40}
              loop
            />
          </h4>

          <p className="mt-3">
            I build scalable web applications and love solving real-world
            problems using modern technologies.
          </p>

          <div className="mt-4">
            <button
              className="btn btn-primary me-3"
              onClick={() => {
                window.open("/media/images/gresume.pdf", "_blank");
              }}
            >
              Resume
            </button>
            <button
              className="btn btn-outline-dark"
              onClick={() => {
                document
                  .getElementById("contact")
                  .scrollIntoView({ behavior: "smooth" });
              }}
            >
              Contact Me
            </button>
          </div>
        </div>
        <div className="col-md-6 p-5 mb-5 col-sm-12">
          <img
            src="/media/images/logo.jpeg"
            alt="Gaurav"
            className="img-fluid rounded-circle"
            style={{ maxWidth: "400px" }}
          />
        </div>
      </div>
    </div>
  );
}

export default HomePage;
