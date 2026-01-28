import React from "react";
import { FaEnvelope, FaPhoneAlt, FaLinkedin, FaGithub } from "react-icons/fa";

function ContactPage() {
  return (
    <section className="container my-5 p-5">
      <div className="text-center mb-5">
        <h2>Contact Me</h2>
        <p className="text-muted">
          Feel free to reach out for opportunities or collaboration
        </p>
      </div>

      <div className="row g-4">
        {/* Contact Info */}
        <div className="col-md-5">
          <div className="contact-card">
            <h5 className="mb-4">Get in Touch</h5>

            <div className="contact-item">
              <FaEnvelope />
              <span>mandalgaurav350@gmail.com</span>
            </div>

            <div className="contact-item">
              <FaPhoneAlt />
              <span>+91 9503698228</span>
            </div>

            <div className="contact-item">
              <FaLinkedin />
              <a
                href="https://www.linkedin.com/in/gaurav-mandal-abb223253/"
                target="_blank"
                rel="noreferrer"
              >
                LinkedIn Profile
              </a>
            </div>

            <div className="contact-item">
              <FaGithub />
              <a
                href="https://github.com/gaurav8228"
                target="_blank"
                rel="noreferrer"
              >
                GitHub Profile
              </a>
            </div>
          </div>
        </div>

        {/* Contact Form */}
        <div className="col-md-7">
          <div className="contact-card">
            <h5 className="mb-4">Send a Message</h5>

            <form>
              <div className="mb-3">
                <input
                  type="text"
                  className="form-control"
                  placeholder="Your Name"
                />
              </div>

              <div className="mb-3">
                <input
                  type="email"
                  className="form-control"
                  placeholder="Your Email"
                />
              </div>

              <div className="mb-3">
                <textarea
                  rows="4"
                  className="form-control"
                  placeholder="Your Message"
                ></textarea>
              </div>

              <button type="submit" className="btn btn-primary px-4">
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

export default ContactPage;
