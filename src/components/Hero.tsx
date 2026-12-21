import "./Hero.css";
import Intro from "../assets/intro-bg.jpg";
import srcImage from "../assets/my-image.png";

const Hero = () => {
  return (
    <section id="home" className="hero" aria-label="Introduction">
      <div className="mask">
        <img src={Intro} alt="" className="intro-img" />
      </div>
      <div className="content">
        <img src={srcImage} alt="Portrait of Megas" className="my-image" />
        <p>Hi, I'm Megas, nice to meet you</p>
        <h1>Full Stack Developer</h1>
        <div>
          <a href="#projects" className="btn">
            Projects
          </a>
          <a href="#contact" className="btn btn-light">
            Contact
          </a>
        </div>
      </div>
    </section>
  );
};

export default Hero;
