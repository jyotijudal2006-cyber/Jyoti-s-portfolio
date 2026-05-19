import { portfolioData } from '../data';

function Skills() {
  const { skills } = portfolioData;
  const allSkills = [
    ...skills.languages,
    ...skills.frameworks,
    ...skills.design,
  ];

  return (
    <section id="skills" className="section" data-aos="fade-up">
      <div className="container">
        <div className="section-title">
          Skills
        </div>

        <ul className="tech-list">
          {allSkills.map((skill) => (
            <li key={skill}>{skill}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export default Skills;
