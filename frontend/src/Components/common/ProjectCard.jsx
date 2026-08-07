import Card from "react-bootstrap/Card";
import Button from "react-bootstrap/Button";
import Badge from "react-bootstrap/Badge";
import "../../assets/css/components/common/ProjectCard.css";

const ProjectCard = ({ project, role, activeTab, onClick, onSave }) => {
    return (
        <Card
            className="project-card shadow-sm"
            onClick={() => onClick?.(project)}
        >
            {/* Header */}
            <Card.Header className="project-card-header">
                <div className="company-section">
                    <img
                        src={project.companyLogo}
                        alt={project.company}
                        className="company-logo"
                    />
                    <div>
                        <small className="company-name">
                            {project.company}
                        </small>

                        <h5 className="project-title">
                            {project.title}
                        </h5>
                    </div>
                </div>
                {role === "student" && activeTab === "projects" && (
                    <Button
                        variant="light"
                        className="save-btn"
                        onClick={(e) => {
                            e.stopPropagation();
                            onSave?.(project.id);
                        }}
                        aria-label={project.isSaved ? "Remove from saved projects" : "Save project"}
                    >
                        <i
                            className={
                                project.isSaved
                                    ? "bi bi-bookmark-fill"
                                    : "bi bi-bookmark"
                            }
                        ></i>
                    </Button>
                )}
            </Card.Header>
            {/* Body */}
            <Card.Body>

                <Card.Text className="project-description">
                    {project.description}
                </Card.Text>
                <div className="skills-container">
                    {project.skills.map((skill) => (
                        <Badge
                            key={skill}
                            bg="primary"
                            pill
                            className="skill-badge"
                        >
                            {skill}
                        </Badge>
                    ))}
                </div>
            </Card.Body>

            {/* Footer */}
            <Card.Footer className="project-footer">
                <span className="duration">
                    ⏳ {project.duration}
                </span>
            </Card.Footer>

        </Card>
    );
};

export default ProjectCard;