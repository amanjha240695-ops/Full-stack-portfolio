import "./About.css";
import {
  FaLaptopCode,
  FaServer,
  FaCode,
  FaMapMarkerAlt,
} from "react-icons/fa";

const About = () => {
  return (
    <section className="about section" id="about">
      <div className="container">
        <div className="section-header">
          <span className="section-tag">About Me</span>

          <h2 className="section-title">
            Building complete web applications, from interface to database.
          </h2>

          <p className="section-description">
            I'm <strong>Aman Kumar Jha</strong>, a Full-Stack Developer who
            builds fast, responsive, and user-friendly web applications from
            the interface all the way to the database. On the frontend, I work
            with React, JavaScript, HTML, and CSS, focusing on performance,
            accessibility, and clean user experience. On the backend, I build
            REST APIs and data-driven features using Node.js, Express.js, and
            MongoDB, and I've worked through real challenges like database
            integration and debugging. I'm also learning UI/UX design so that
            what I build is not only functional but also intuitive and
            visually polished. I'm actively seeking a MERN Stack Developer
            Internship where I can contribute to real-world products,
            collaborate with experienced developers, and keep growing every
            day.
          </p>
        </div>

        <div className="about-grid">
          <div className="about-card">
            <FaLaptopCode className="about-icon" />
            <h3>Full Stack Development</h3>
            <p>
              Building responsive, accessible and high-performance interfaces
              with React, JavaScript, HTML and CSS.
            </p>
          </div>

          <div className="about-card">
            <FaServer className="about-icon" />
            <h3>Backend Development</h3>
            <p>
              Creating REST APIs and database-driven features using Node.js,
              Express.js and MongoDB.
            </p>
          </div>

          <div className="about-card">
            <FaCode className="about-icon" />
            <h3>Projects</h3>
            <p>
              Developed multiple projects using React, APIs, responsive UI
              design and full-stack integration.
            </p>
          </div>

          <div className="about-card">
            <FaMapMarkerAlt className="about-icon" />
            <h3>Location</h3>
            <p>
              India • Available for Remote & On-site Full-Stack Internship
              opportunities.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;