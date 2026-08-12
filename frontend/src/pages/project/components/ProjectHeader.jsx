import { Button, Badge } from "react-bootstrap";
import { BsArrowLeft } from "react-icons/bs";

const ProjectHeader = ({ project, onBack }) => {

  const clientName =
    project.client?.name || "Client";

  const getStatusVariant = () => {
    switch (project.status) {
      case "Available":
        return "primary";

      case "Active":
        return "success";

      case "Completed":
        return "secondary";

      default:
        return "secondary";
    }
  };

  return (
    <div className="d-flex justify-content-between align-items-center">

      {/* =========================
                Back + Project Information
            ========================= */}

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
            {clientName}
          </p>

        </div>

      </div>


      {/* =========================
                Project Status
            ========================= */}

      <Badge
        bg={getStatusVariant()}
        className="text-capitalize px-3 py-2"
      >
        {project.status}
      </Badge>

    </div>
  );
};

export default ProjectHeader;