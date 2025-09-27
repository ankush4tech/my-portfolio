import React from 'react';
import '../styles/Hero.css';
import myImage from "../assest/ankush.jpg"
const Hero = () => {
  return (
    <section id="home" className="hero">
      <div className="container">
        <div className="hero-content">
          <div className="hero-text">
            <h1>Hi, I'm <span className="highlight">Ankush Kumar</span></h1>
            <h2>Frontend Developer</h2>
            <p>I create beautiful and functional websites that provide amazing user experiences.</p>
            <div className="hero-buttons">
              <a href="#projects" className="btn btn-primary">View My Work</a>
              <a href="#contact" className="btn btn-secondary">Get In Touch</a>
            </div>
          </div>
          <div className="hero-image">
            <div className="image-placeholder">
                
             
        <img className="image-placeholder"src= {myImage} alt="ankush "width={300}/>
              
             
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;