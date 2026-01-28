import React from "react";
import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";

function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="row gy-4">
          {/* Branding */}
          <div className="col-md-4">
            <h5>Gaurav Mandal</h5>
            <p className="footer-text">
              MERN Developer | Java Developer
            </p>
          </div>

          {/* Quick Links */}
          <div className="col-md-4">
            <h6>Quick Links</h6>
            <ul className="footer-links">
              <li><a href="#home">Home</a></li>
              <li><a href="#about">About</a></li>
              <li><a href="#skills">Skills</a></li>
              <li><a href="#projects">Projects</a></li>
              <li><a href="#contact">Contact</a></li>
            </ul>
          </div>

          {/* Social */}
          <div className="col-md-4">
            <h6>Connect</h6>
            <div className="footer-socials">
              <a
                href="https://github.com/"
                target="_blank"
                rel="noreferrer"
              >
                <FaGithub />
              </a>

              <a
                href="https://www.linkedin.com/in/gaurav-mandal-abb223253/"
                target="_blank"
                rel="noreferrer"
              >
                <FaLinkedin />
              </a>

              <a href="mailto:gauravmandal.dev@gmail.com">
                <FaEnvelope />
              </a>
            </div>
          </div>
        </div>

        <hr className="footer-divider" />

        <div className="text-center footer-bottom">
          © {new Date().getFullYear()} Gaurav Mandal. All rights reserved.
        </div>
      </div>
    </footer>
  );
}

export default Footer;
