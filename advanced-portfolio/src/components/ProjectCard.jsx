import React from 'react';

const ProjectCard = ({ title, type, description, tags }) => {
  return (
    <div className="project-card">
      <div className="project-type">{type}</div>
      <h3 className="project-title">{title}</h3>
      <p className="project-desc">{description}</p>
      <div className="project-tags">
        {tags.map((tag, index) => (
          <span 
            key={index} 
            className="skill-badge" 
            style={{ fontSize: '0.8rem', padding: '0.35rem 0.85rem' }}
          >
            {tag}
          </span>
        ))}
      </div>
    </div>
  );
};

export default ProjectCard;
