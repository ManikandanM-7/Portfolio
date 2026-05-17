import React from 'react';
import Navbar from './components/Navbar';
import ProjectCard from './components/ProjectCard';
import SkillBadge from './components/SkillBadge';
import './App.css';

const App = () => {
  const projects = [
    {
      title: "IoT-Based Transformer Health Monitoring System",
      type: "3rd Year Major Project",
      description: "An automated edge computing system to track transformer analytics in real-time. Optimized hardware scripts to stream data via dynamic delta telemetry thresholds to significantly lower channel overhead.",
      tags: ["C++", "IoT Sensors", "Data Analytics", "Dashboard Pipelines"]
    },
    {
      title: "Smarter Cities, Safer Citizens",
      type: "Data Architecture Platform",
      description: "An urban risk-scoring routing ecosystem. Resolved performance blockers by implementing pre-calculated indexed database query caching layers, cutting cold-start bootups from 30 minutes to sub-5 seconds.",
      tags: ["Python", "SQL Optimization", "Data Pipelines"]
    },
    {
      title: "Wealth Navigator Dashboard",
      type: "Business Intelligence",
      description: "An analytical dashboard stack architected to parse complicated enterprise operational data configurations into systematic key performance indicator visualizations.",
      tags: ["React", "Data Engineering", "Metrics Architecture"]
    }
  ];

  const coreSkills = [
    "Python", "React", "SQL", "C++", "Kotlin", 
    "Machine Learning", "IoT Architecture", "Performance Engineering"
  ];

  const certifications = [
    "IBM (Data Science & Scala)", 
    "Cisco", 
    "UiPath"
  ];

  return (
    <>
      <Navbar />

      <main>
        {/* Hero Section */}
        <section id="about" className="hero">
          <div className="container hero-content">
            <h1>Manikandan Manickam</h1>
            <h2>AI & Data Science Student | Backend & System Optimization Engineer</h2>
            <p>
              A pre-final year AI & Data Science student specializing in building data-driven applications, 
              scalable backends, and IoT systems.
            </p>
          </div>
        </section>

        {/* Projects Section */}
        <section id="projects">
          <div className="container">
            <h2 className="section-title">Featured <span>Projects</span></h2>
            <div className="projects-grid">
              {projects.map((project, index) => (
                <ProjectCard 
                  key={index}
                  title={project.title}
                  type={project.type}
                  description={project.description}
                  tags={project.tags}
                />
              ))}
            </div>
          </div>
        </section>

        {/* Skills & Certifications Section */}
        <section id="skills">
          <div className="container">
            <h2 className="section-title">Skills & <span>Certifications</span></h2>
            
            <div className="skills-container">
              <div className="skills-category">
                <h3>Core Skills</h3>
                <div className="skills-list">
                  {coreSkills.map((skill, index) => (
                    <SkillBadge key={`skill-${index}`} skill={skill} />
                  ))}
                </div>
              </div>

              <div className="skills-category">
                <h3>Certifications</h3>
                <div className="skills-list">
                  {certifications.map((cert, index) => (
                    <SkillBadge key={`cert-${index}`} skill={cert} />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <p>&copy; {new Date().getFullYear()} Manikandan Manickam. All rights reserved.</p>
      </footer>
    </>
  );
};

export default App;
