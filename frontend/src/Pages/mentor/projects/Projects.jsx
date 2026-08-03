import { useMemo, useState } from "react";
import { Row, Col } from "react-bootstrap";
import { useNavigate } from "react-router-dom";

import ProjectNav from "../../project/ProjectNav";
import ProjectFilters from "../../project/ProjectFilters";
import ProjectCard from "../../project/ProjectCard";

import { projects } from "../../../data/projectsData";

const MentorProjects = () => {

  const navigate = useNavigate();

  /* ---------- Tabs ---------- */

  const tabs = [
    { key: "active", label: "Active" },
    { key: "completed", label: "Completed" },
  ];

  const [activeTab, setActiveTab] = useState("active");

  /* ---------- Filters ---------- */

  const [search, setSearch] = useState("");
  const [skill, setSkill] = useState("");
  const [duration, setDuration] = useState("");
  const [sort, setSort] = useState("");

  /* ---------- Card Click ---------- */

  const handleCardClick = (project) => {
    navigate(`/mentor/projects/${project.id}`);
  };

  /* ---------- Filter ---------- */

  const filteredProjects = useMemo(() => {

    let data = projects.filter(
      (project) => project.status === activeTab
    );

    if (search) {
      data = data.filter(project =>
        project.title
          .toLowerCase()
          .includes(search.toLowerCase())
      );
    }

    if (skill) {
      data = data.filter(project =>
        project.skills.includes(skill)
      );
    }

    if (duration) {
      data = data.filter(
        project => project.duration === duration
      );
    }

    if (sort === "latest") {
      data = [...data].reverse();
    }

    return data;

  }, [activeTab, search, skill, duration, sort]);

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

        {filteredProjects.map(project => (

          <Col
            xl={4}
            lg={6}
            md={6}
            xs={12}
            key={project.id}
          >

            <ProjectCard
              project={project}
              role="mentor"
              tab={activeTab}
              onCardClick={handleCardClick}
            />

          </Col>

        ))}

      </Row>

    </>
  );
};

export default MentorProjects;