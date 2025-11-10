import { profileData } from '../data/ProfileData';
import './Hero.css';

function Hero() {
  return (
    <section id="home" className="hero">
      <div className="hero-content">
        <div className="hero-text">
          <h1 className="hero-title">
            Hi, I'm <span className="highlight">{profileData.name}</span>
          </h1>
          <p className="hero-subtitle">{profileData.title}</p>
          <p className="hero-bio">{profileData.bio}</p>

          <div className="hero-buttons">
            <a href="#projects" className="btn btn-primary">
              View My Work
            </a>
            <a href="#contact" className="btn btn-secondary">
              Contact Me
            </a>
          </div>
        </div>

        <div className="hero-image">
          <img
            src="/profile-photo.jpg"
            alt={profileData.name}
          />
        </div>
      </div>

      <div className="scroll-indicator">
        <span>Scroll Down</span>
        <div className="arrow">↓</div>
      </div>
    </section>
  );
}

export default Hero;