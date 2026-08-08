import { Button, Badge } from "react-bootstrap";
import { BsArrowLeft } from "react-icons/bs";

const ProjectHeader = ({ project, onBack }) => {
  return (
    <div className="workspace-header">

      <div className="d-flex align-items-center gap-3">

        <Button
          variant="light"
          className="rounded-circle"
          onClick={onBack}
        >
          <BsArrowLeft />
        </Button>

        <div>

          <h3 className="mb-1">
            {project.title}
          </h3>

          <p className="text-muted mb-0">
            {project.client.company}
          </p>

        </div>

      </div>

      <Badge
        bg={
          project.status === "available"
            ? "primary"
            : project.status === "active"
            ? "success"
            : "secondary"
        }
        className="text-capitalize px-3 py-2"
      >
        {project.status}
      </Badge>

    </div>
  );
};

export default ProjectHeader;