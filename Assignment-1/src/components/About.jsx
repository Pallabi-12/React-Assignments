
import './About.css';

// Component 3: About Me
function About() {
  return (
    <section id="about" className="section">
      <p className="small-heading">GET TO KNOW ME</p>
      <h2>
        About <span>Me</span>
      </h2>

      <div className="about-grid">
        <div className="about-card">
          <p>
            Hello! I am Pallabi Prasad, a Bachelor of Computer
            Applications (BCA) student currently pursuing
            Semester 7. I am passionate about web development,
            programming, software development and modern
            technologies.
          </p>
        </div>

        <div className="about-card">
          <p>
            I enjoy learning new technologies, exploring creative
            ideas and improving my technical knowledge.
            My goal is to become a skilled software developer
            and create innovative, user-friendly applications
            that solve real-world problems.
          </p>
        </div>
      </div>
    </section>
  );
}

export default About;

