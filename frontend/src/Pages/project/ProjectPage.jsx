import { useMemo, useState } from "react";
import { Row, Col } from "react-bootstrap";
import { useNavigate } from "react-router-dom";

import ProjectNav from "./ProjectNav";
import ProjectFilters from "./ProjectFilters";
import ProjectCard from "./ProjectCard";
import ProjectDetailsModal from "./ProjectDetailsModal";

import { projects } from "../../data/projectsdata";

const ProjectPage = ({ role }) => {
  const navigate = useNavigate();

  /* ---------------------- Tabs ---------------------- */

  const tabs = useMemo(() => {
    if (role === "mentor") {
      return [
        { key: "active", label: "Active" },
        { key: "completed", label: "Completed" },
      ];
    }

    return [
      { key: "available", label: "Available" },
      { key: "active", label: "Active" },
      { key: "completed", label: "Completed" },
    ];
  }, [role]);

  const [activeTab, setActiveTab] = useState(tabs[0].key);

  /* ---------------------- Filters ---------------------- */

  const [search, setSearch] = useState("");
  const [skill, setSkill] = useState("");
  const [duration, setDuration] = useState("");
  const [sort, setSort] = useState("");

  /* ---------------------- Modal ---------------------- */

  const [showModal, setShowModal] = useState(false);
  const [selectedProject, setSelectedProject] = useState(null);

  /* ---------------------- Actions ---------------------- */

  const handleCardClick = (project) => {
    if (
      (role === "student" || role === "client") &&
      activeTab === "available"
    ) {
      setSelectedProject(project);
      setShowModal(true);
      return;
    }

    navigate(`/${role}/projects/${project.id}`);
  };

  const handleSave = (project) => {
    console.log("Save", project);
  };

  const handleApply = (project) => {
    console.log("Apply", project);
  };

  /* ---------------------- Filter ---------------------- */

  const filteredProjects = projects
    .filter((project) => project.status === activeTab)
    .filter((project) => {
      if (
        search &&
        !project.title.toLowerCase().includes(search.toLowerCase())
      )
        return false;

      if (skill && !project.skills.includes(skill))
        return false;

      if (duration && project.duration !== duration)
        return false;

      return true;
    });

  /* ---------------------- UI ---------------------- */

  return (
    <>
      <ProjectNav
        tabs={tabs}
        activeTab={activeTab}
        onTabChange={setActiveTab}
      />

      <div className="mt-4" />

      <ProjectFilters
        search={search}
        setSearch={setSearch}
        skill={skill}
        setSkill={setSkill}
        duration={duration}
        setDuration={setDuration}
        sort={sort}
        setSort={setSort}
      />

      <Row className="g-4 mt-2">
        {filteredProjects.map((project) => (
          <Col xl={4} lg={6} md={6} xs={12} key={project.id}>
            <ProjectCard
              project={project}
              role={role}
              tab={activeTab}
              onCardClick={handleCardClick}
              onSave={handleSave}
              onApply={handleApply}
            />
          </Col>
        ))}
      </Row>

      <ProjectDetailsModal
        show={showModal}
        onHide={() => setShowModal(false)}
        project={selectedProject}
        role={role}
        onApply={handleApply}
      />
    </>
  );
};

export default ProjectPage;