import ReactDOM from "react-dom/client";
import "./index.css";
import AboutPage from "./pages/AboutPage";
import ContactPage from "./pages/ContactPage";
import EducationPage from "./pages/EducationPage";
import Footer from "./pages/Footer";
import HomePage from "./pages/HomePage";
import NavBar from "./pages/NavBar";
import ProjectsPage from "./pages/ProjectsPage";
import SkillsPage from "./pages/SkillsPage";
const root = ReactDOM.createRoot(document.getElementById("root"));

root.render(
   <>
      <NavBar />

      <section id="home">
        <HomePage />
      </section>

      <section id="about">
        <AboutPage />
      </section>

      <section id="skills">
        <SkillsPage />
      </section>

      <section id="projects">
        <ProjectsPage />
      </section>

      <section id="education">
        <EducationPage />
      </section>

      <section id="contact">
        <ContactPage />
      </section>

      <Footer />
    </>
);
