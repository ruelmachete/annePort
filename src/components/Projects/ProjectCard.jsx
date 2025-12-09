import React from 'react';
import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa';
import './ProjectCard.css';

const ProjectCard = ({ project }) => {
  return (
    <div className="project-card">
      <div className="project-img-container">
        <img 
          src={project.image || 'https://via.placeholder.com/600x400'} 
          alt={project.title} 
          className="project-img" 
        />
        {/* Overlay that appears on hover */}
        <div className="project-overlay">
          <div className="overlay-links">
            {project.github && (
              <a href={project.github} target="_blank" rel="noreferrer" className="overlay-btn" title="View Code">
                <FaGithub />
              </a>
            )}
            {project.live && (
              <a href={project.live} target="_blank" rel="noreferrer" className="overlay-btn" title="Live Demo">
                <FaExternalLinkAlt />
              </a>
            )}
          </div>
        </div>
      </div>

      <div className="project-info">
        <h3 className="project-title">{project.title}</h3>
        
        {/* Handle both array and string format for tech stack */}
        <div className="tech-stack">
          {Array.isArray(project.tech) 
            ? project.tech.map((t, i) => <span key={i} className="tech-tag">{t}</span>)
            : typeof project.tech === 'string' 
              ? project.tech.split(',').map((t, i) => <span key={i} className="tech-tag">{t.trim()}</span>)
              : null
          }
        </div>

        <p className="project-desc">{project.description}</p>
      </div>
    </div>
  );
};

export default ProjectCard;