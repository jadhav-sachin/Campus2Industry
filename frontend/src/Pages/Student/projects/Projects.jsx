import React from 'react'
import { useState } from "react";
import { Row, Col } from "react-bootstrap"
import { useNavigate } from 'react-router-dom';

import NavTabs from "../../../components/common/ProjectNav";
import ProjectFilters from '../../../components/common/ProjectFilters';
import ProjectCard from '../../../components/common/ProjectCard';
import ProjectDetailsModal from '../../../components/common/ProjectDetailModal';
import { projects } from "../../../data/projectsdata"


const Projects = () => {
  const [activeTab, setActiveTab] = useState("projects");
  const tabs = [
    { key: "projects", label: "Projects" },
    { key: "active", label: "Active" },
    { key: "completed", label: "Completed" },
  ];


  const [search, setSearch] = useState("");
  const [skill, setSkill] = useState("");
  const [duration, setDuration] = useState("");
  const [sort, setSort] = useState("");

  const [showModal, setShowModal] = useState(false);
  const [selectedProject, setSelectedProject] = useState(null);

  const handleProjectClick = (project) => {
    setSelectedProject(project);
    setShowModal(true);
  };

  const filteredProjects = projects.filter((project) => {
    if (activeTab === "projects")
      return project.projectStatus === "available";

    if (activeTab === "active")
      return project.projectStatus === "active";

    if (activeTab === "completed")
      return project.projectStatus === "completed";

    return true;
  });

  return (
    <>

      <NavTabs
        tabs={tabs}
        activeTab={activeTab}
        onTabChange={setActiveTab}
      />
      <div style={{ marginTop: "20px" }}></div>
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
          <Col
            key={project.id}
            xl={4}
            lg={6}
            md={6}
            sm={12}
          >
            <ProjectCard
              project={project}
              role="student"
              activeTab={activeTab}
              onClick={handleProjectClick}
            />
          </Col>
        ))}

      </Row>

      <ProjectDetailsModal
        show={showModal}
        onHide={() => setShowModal(false)}
        project={selectedProject}
        role="student"
      />


    </>
  )
}

export default Projects
