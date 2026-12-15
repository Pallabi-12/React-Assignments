import { Send } from 'lucide-react';
import './Hero.css';
import profilePhoto from './IMG20230127170307_Original.jpeg';

function Hero() {
  return (
    <section id="home" className="hero">
      <div className="hero-glow hero-glow-top" />
      <div className="hero-glow hero-glow-bottom" />

      <div className="hero-grid">
        <div className="hero-content">
          <p className="hero-intro">
            HELLO, WELCOME TO MY PORTFOLIO
          </p>

          <h1 className="hero-name">
            I'm <span>Pallabi Prasad</span>
          </h1>

          <h2 className="hero-role">
            BCA Student
            <span className="hero-role-divider"> | </span>
            Aspiring Web Developer
          </h2>

          <p className="hero-description">
            I am a passionate BCA student interested in web
            development, programming and modern technologies.
            I enjoy building creative digital experiences
            and continuously improving my technical skills.
          </p>

          <div className="hero-actions">
            <a href="#contact" className="btn btn-primary">
              Contact Me
              <Send size={16} />
            </a>

            <a href="#about" className="btn btn-outline">
              About Me
            </a>
          </div>
        </div>

  <div className="hero-monogram-wrap">
  <img
    src={profilePhoto}
    alt="Pallabi Prasad"
    className="profile-photo"
  />
</div>
      </div>
    </section>
  );
}

export default Hero;
