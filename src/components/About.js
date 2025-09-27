import React from 'react';
import '../styles/About.css';
import ankush2 from "../assest/ankush2.png"

const About = () => {
  return (
    <section id="about" className="about section">
      <div className="container">
        <h2 className="section-title">About Me</h2>
        <div className="about-content">
          <div className="about-text">
            <p>
              I'm a passionate frontend developer with expertise in creating dynamic, 
              responsive web applications. With a strong foundation in modern web technologies, 
              I love turning complex problems into simple, beautiful designs.
            </p>
            <p>
              When I'm not coding, you can find me exploring new technologies, 
              contributing to open-source projects, or enjoying outdoor activities.
            </p>
            <div className="about-stats">
              <div className="stat">
                <h3>2+</h3>
                <p>Years Experience</p>
              </div>
              <div className="stat">
                <h3>50+</h3>
                <p>Projects Completed</p>
              </div>
              <div className="stat">
                <h3>20+</h3>
                <p>Happy Clients</p>
              </div>
            </div>
          </div>
          <div className="about-image">
            <div className="image-placeholder">
              <div className='myphoto'>
                <img src= {ankush2} alt="ankush2 "width={300}/>

              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;