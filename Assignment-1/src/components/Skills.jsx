 import './Skills.css';

const skills = [
  'HTML',
  'CSS',
  'JavaScript',
  'React',
  'Python',
  'C Programming',
  'Java',
  'MySQL',
  'R Programming',
  'Git & GitHub',
  'Responsive Web Design',
  'Problem Solving'
];

function Skills() {
  return (
    <section id="skills" className="section">
      <p className="small-heading">MY TECHNICAL EXPERTISE</p>
      <h2>
        My <span>Skills</span>
      </h2>

      <div className="skills-container">
        {skills.map((skill, index) => (
          <div className="skill-card" key={index}>
            {skill}
          </div>
        ))}
      </div>
    </section>
  );
}

export default Skills;
