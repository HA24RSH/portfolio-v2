import { Link } from 'react-router-dom';
import projects from '../../data/projectData';
import { ProjectCard } from './ProjectCard';
import './Projects.css';

export const Projects = ({ preview = false }) => {
  const displayedProjects = preview ? projects.slice(0, 2) : projects;

  return (
    <section className={`projects${preview ? ' projects--preview' : ' projects--page'}`}>
      {preview ? (
        <h2 className="section-title">Projects</h2>
      ) : (
        <>
          <h1 className="projects__page-title">Projects</h1>
          <p className="projects__subtitle">A selection of things I've built.</p>
        </>
      )}

      <div className="projects__grid">
        {displayedProjects.map((project) => (
          <ProjectCard key={project.title} project={project} compact={preview} />
        ))}
      </div>

      {preview && (
        <div className="projects__footer">
          <Link to="/projects" className="ghost-btn">Show all projects</Link>
        </div>
      )}
    </section>
  );
};
