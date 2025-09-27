import React from 'react';
import '../styles/Projects.css';

const Projects = () => {
  const projects = [
    {
      id: 1,
      title: 'E-Commerce Website',
      description: 'A fully responsive e-commerce platform with shopping cart and payment integration.',
      technologies: ['React', 'Node.js', 'MongoDB'],
      image: 'project1.jpg',
      liveDemo: '#',
      sourceCode: '#'
    },
    {
      id: 2,
      title: 'Task Management App',
      description: 'A productivity app for managing daily tasks with drag-and-drop functionality.',
      technologies: ['React', 'Firebase', 'Material-UI'],
      image: 'project2.jpg',
      liveDemo: '#',
      sourceCode: '#'
    },
    {
      id: 3,
      title: 'Weather Dashboard',
      description: 'Real-time weather application with location-based forecasts.',
      technologies: ['JavaScript', 'API Integration', 'CSS3'],
      image: 'project3.jpg',
      liveDemo: '#',
      sourceCode: '#'
    }
  ];

  return (
    <section id="projects" className="projects section">
      <div className="container">
        <h2 className="section-title">My Projects</h2>
        <div className="projects-grid">
          {projects.map(project => (
            <div key={project.id} className="project-card">
              <div className="project-image">
                <div className="image-placeholder">
                  <span>{project.title}</span>
                </div>
              </div>
              <div className="project-content">
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <div className="project-technologies">
                  {project.technologies.map((tech, index) => (
                    <span key={index} className="tech-tag">{tech}</span>
                  ))}
                </div>
                <div className="project-links">
                  <a href={project.liveDemo} className="btn btn-primary">Live Demo</a>
                  <a href={project.sourceCode} className="btn btn-secondary">Source Code</a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;