import GitHubIcon from '@mui/icons-material/GitHub';
import './ProjectCard.css';

export const ProjectCard = ({ project, compact = false }) => (
  <article className={`project-card${compact ? ' project-card--compact' : ''}`}>
    <img className="project-card__image" src={project.img} alt={`${project.title} project`} />
    <div className="project-card__content">
      <h3 className="project-card__title">{project.title}</h3>
      <p className="project-card__description">{project.description}</p>
      <a
        className="project-card__link"
        href={project.gitHub}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`View ${project.title} on GitHub`}
      >
        <GitHubIcon sx={{ fontSize: 16 }} />
        View on GitHub
      </a>
    </div>
  </article>
);
