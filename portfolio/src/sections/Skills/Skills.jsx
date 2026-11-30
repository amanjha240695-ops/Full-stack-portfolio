import "./Skills.css";
import skillsData from "../../data/skills";

const Skills = () => {
  return (
    <section className="skills section" id="skills">
      <div className="container">
        <div className="section-header">
          <span className="section-tag">Skills</span>

          <h2 className="section-title">
            Technologies I use to build modern web applications.
          </h2>

          <p className="section-description">
I build full-stack web applications, from responsive, accessible
interfaces with React to REST APIs and databases using Node.js, Express.js,
and MongoDB. Alongside development, I'm learning UI/UX design to make
what I build more intuitive and polished.
</p>
        </div>

        <div className="skills-grid">
          {skillsData.map((category) => (
            <div className="skills-card" key={category.title}>
              <h3 className="skills-card-title">{category.title}</h3>

              <div className="skills-list">
                {category.skills.map((skill) => (
                  <span className="skill-chip" key={skill}>
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;