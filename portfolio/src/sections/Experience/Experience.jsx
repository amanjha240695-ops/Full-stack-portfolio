import "./Experience.css";
import {
  FaCode,
  FaLaptopCode,
  FaTools,
  FaBriefcase,
} from "react-icons/fa";

const Experience = () => {
  return (
    <section className="experience section" id="experience">
      <div className="container">
        <div className="section-heading">
          <span className="section-tag">Experience</span>

          <h2>
            Building Skills Through <span>Real Projects</span>
          </h2>

          <p>
            As a fresher, I have developed practical full-stack skills by
            building real-world projects, solving development challenges, and
            creating complete web applications from the interface to the
            database.
          </p>
        </div>

        <div className="experience-grid">
          <article className="experience-card">
            <div className="experience-icon">
              <FaCode />
            </div>

            <h3>Full-Stack Development Journey</h3>

            <p>
              Started my web development journey by learning HTML, CSS,
              JavaScript, and React, then moved on to backend development with
              Node.js, Express.js, and MongoDB. Focused on building responsive,
              modern, and user-friendly web applications.
            </p>
          </article>

          <article className="experience-card">
            <div className="experience-icon">
              <FaLaptopCode />
            </div>

            <h3>Personal Projects</h3>

            <p>
              Built multiple frontend and full-stack projects that strengthened
              my problem-solving skills, component architecture, API design,
              responsive design, and clean coding practices.
            </p>
          </article>

          <article className="experience-card">
            <div className="experience-icon">
              <FaTools />
            </div>

            <h3>Hands-on Development</h3>

            <p>
              Experienced in creating reusable React components, building and
              integrating REST APIs, working with MongoDB, using Git & GitHub,
              and debugging applications end to end.
            </p>
          </article>

          <article className="experience-card">
            <div className="experience-icon">
              <FaBriefcase />
            </div>

            <h3>Open for Opportunities</h3>

            <p>
              Currently looking for a Full-Stack Developer Internship or
              entry-level Full-Stack Developer role where I can contribute,
              collaborate, and continue growing as a developer.
            </p>
          </article>
        </div>
      </div>
    </section>
  );
};

export default Experience;