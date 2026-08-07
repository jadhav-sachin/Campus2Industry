import { Row, Col, Button } from "react-bootstrap";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import { BsArrowRight } from "react-icons/bs";

import ProjectCard from "../../../components/common/ProjectCard";
import ProjectDetailsModal from "../../../components/common/ProjectDetailModal";

import "../../../assets/css/pages/Student/dashboard/DashboardProjects.css";

const DashboardProjects = ({ projects }) => {
  const navigate = useNavigate();

  const [showModal, setShowModal] = useState(false);
  const [selectedProject, setSelectedProject] = useState(null);

  const handleOpen = (project) => {
    setSelectedProject(project);
    setShowModal(true);
  };

  return (
    <>
      <div className="dashboard-projects">

        <div className="section-header">

          <div>

            <h3>Recent Projects</h3>

            <p>
              Explore projects that match your interests and start collaborating.
            </p>

          </div>

          <Button
            className="view-all-btn"
            onClick={() => navigate("/student/projects")}
          >
            View All
            <BsArrowRight className="ms-2" />
          </Button>

        </div>

        <Row className="g-4">

          {projects.slice(0, 4).map((project) => (

            <Col lg={6} md={6} key={project.id}>

              <ProjectCard
                project={project}
                role="student"
                activeTab="projects"
                onClick={() => handleOpen(project)}
              />

            </Col>

          ))}

        </Row>

      </div>

      <ProjectDetailsModal
        show={showModal}
        handleClose={() => setShowModal(false)}
        project={selectedProject}
        role="student"
      />
    </>
  );
};

export default DashboardProjects;