import { useEffect, useMemo, useState } from "react";
import {
  Row,
  Col,
  Spinner,
  Alert,
} from "react-bootstrap";
import { useNavigate } from "react-router-dom";
import axios from "axios";

import ProjectNav from "../../project/ProjectNav";
import ProjectFilters from "../../project/ProjectFilters";
import ProjectCard from "../../project/ProjectCard";


const MentorProjects = () => {

  const navigate = useNavigate();


  // ========================================
  // Tabs
  // ========================================

  const tabs = [
    {
      key: "active",
      label: "Active",
    },
    {
      key: "completed",
      label: "Completed",
    },
  ];


  const [activeTab, setActiveTab] =
    useState("active");


  // ========================================
  // Project State
  // ========================================

  const [projects, setProjects] =
    useState([]);

  const [loading, setLoading] =
    useState(false);

  const [error, setError] =
    useState("");


  // ========================================
  // Filters
  // ========================================

  const [search, setSearch] =
    useState("");

  const [skill, setSkill] =
    useState("");

  const [duration, setDuration] =
    useState("");

  const [sort, setSort] =
    useState("");


  // ========================================
  // Fetch Mentor Projects
  // ========================================

  useEffect(() => {

    const fetchMentorProjects =
      async () => {

        try {

          setLoading(true);

          setError("");


          const token =
            localStorage.getItem(
              "token"
            );


          if (!token) {

            setError(
              "Please login to continue."
            );

            return;

          }


          // ====================================
          // API URL
          // ====================================

          let url =
            "http://localhost:8080/api/project/mentor";


          if (
            activeTab === "active"
          ) {

            url +=
              "?status=Active";

          }


          if (
            activeTab === "completed"
          ) {

            url +=
              "?status=Completed";

          }


          // ====================================
          // Get Mentor Projects
          // ====================================

          const response =
            await axios.get(
              url,
              {
                headers: {
                  Authorization:
                    `Bearer ${token}`,
                },
              }
            );


          setProjects(
            response.data.data || []
          );

        } catch (error) {

          console.error(
            "Failed to fetch mentor projects:",
            error
          );


          setError(
            error.response?.data?.message ||
            "Failed to load projects."
          );


          setProjects([]);

        } finally {

          setLoading(false);

        }

      };


    fetchMentorProjects();

  }, [activeTab]);


  // ========================================
  // Card Click
  // ========================================

  const handleCardClick = (
    project
  ) => {

    navigate(
      `/mentor/projects/${project._id}`
    );

  };


  // ========================================
  // Filter Projects
  // ========================================

  const filteredProjects =
    useMemo(() => {

      let data = [
        ...projects,
      ];


      // Search

      if (search) {

        data =
          data.filter(
            (project) =>
              project.title
                ?.toLowerCase()
                .includes(
                  search.toLowerCase()
                )
          );

      }


      // Skill

      if (skill) {

        data =
          data.filter(
            (project) =>
              project.requiredSkills?.includes(
                skill
              )
          );

      }


      // Duration

      if (duration) {

        data =
          data.filter(
            (project) =>
              project.duration ===
              duration
          );

      }


      // Sort

      if (sort === "latest") {

        data.sort(
          (a, b) =>
            new Date(
              b.createdAt
            ) -
            new Date(
              a.createdAt
            )
        );

      }


      return data;

    }, [
      projects,
      search,
      skill,
      duration,
      sort,
    ]);


  // ========================================
  // UI
  // ========================================

  return (

    <>

      {/* ====================================
                Project Navigation
            ==================================== */}

      <ProjectNav
        tabs={tabs}
        activeTab={activeTab}
        onTabChange={
          setActiveTab
        }
      />


      <div className="mt-4" />


      {/* ====================================
                Filters
            ==================================== */}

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


      {/* ====================================
                Error
            ==================================== */}

      {error && (

        <Alert
          variant="danger"
          className="mt-4"
          dismissible
          onClose={() =>
            setError("")
          }
        >
          {error}
        </Alert>

      )}


      {/* ====================================
                Loading
            ==================================== */}

      {loading && (

        <div className="text-center py-5">

          <Spinner
            animation="border"
          />

        </div>

      )}


      {/* ====================================
                Empty State
            ==================================== */}

      {!loading &&
        !error &&
        filteredProjects.length === 0 && (

          <div className="text-center py-5">

            <h4>
              No {activeTab.toLowerCase()} projects
            </h4>

            <p className="text-muted">
              Projects assigned to you will
              appear here.
            </p>

          </div>

        )}


      {/* ====================================
                Project Cards
            ==================================== */}

      {!loading &&
        filteredProjects.length > 0 && (

          <Row className="g-4 mt-2">

            {filteredProjects.map(
              (project) => (

                <Col
                  xl={4}
                  lg={6}
                  md={6}
                  xs={12}
                  key={
                    project._id
                  }
                >

                  <ProjectCard
                    project={
                      project
                    }

                    role="mentor"

                    tab={
                      activeTab
                    }

                    onCardClick={
                      handleCardClick
                    }
                  />

                </Col>

              )
            )}

          </Row>

        )}

    </>

  );

};


export default MentorProjects;