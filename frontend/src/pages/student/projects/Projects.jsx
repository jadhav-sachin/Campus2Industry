import { useEffect, useMemo, useState } from "react";
import { Row, Col, Spinner, Alert } from "react-bootstrap";
import { useNavigate, useSearchParams } from "react-router-dom";
import axios from "axios";

import ProjectNav from "../../project/ProjectNav";
import ProjectFilters from "../../project/ProjectFilters";
import ProjectCard from "../../project/ProjectCard";
import ProjectDetailsModal from "../../project/ProjectDetailsModal";

const StudentProjects = () => {

  const navigate = useNavigate();

  const [searchParams] =
    useSearchParams();


  // ========================================
  // Tabs
  // ========================================

  const tabs = [
    {
      key: "available",
      label: "Available",
    },
    {
      key: "active",
      label: "Active",
    },
    {
      key: "completed",
      label: "Completed",
    },
    {
      key: "saved",
      label: "Saved",
    },
  ];


  const [activeTab, setActiveTab] =
    useState(
      searchParams.get("tab") ||
      "available"
    );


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
  // Saved Projects
  // ========================================

  const [savedProjectIds, setSavedProjectIds] =
    useState([]);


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
  // Details Modal
  // ========================================

  const [showModal, setShowModal] =
    useState(false);

  const [selectedProject, setSelectedProject] =
    useState(null);


  // ========================================
  // Tab Change
  // ========================================

  const handleTabChange = (tab) => {

    setActiveTab(tab);

    if (tab === "available") {

      navigate(
        "/student/projects"
      );

    } else {

      navigate(
        `/student/projects?tab=${tab}`
      );

    }

  };


  // ========================================
  // Fetch Saved Project IDs
  // ========================================

  const fetchSavedProjectIds = async (
    token
  ) => {

    try {

      const response =
        await axios.get(
          "http://localhost:8080/api/saved-projects",
          {
            headers: {
              Authorization:
                `Bearer ${token}`,
            },
          }
        );


      const savedIds =
        (response.data.data || [])
          .map(
            (saved) =>
              saved.project?._id
          )
          .filter(Boolean);


      setSavedProjectIds(
        savedIds
      );

    } catch (error) {

      console.error(
        "Failed to fetch saved projects:",
        error
      );

      setSavedProjectIds([]);

    }

  };


  // ========================================
  // Fetch Projects
  // ========================================

  useEffect(() => {

    const fetchProjects = async () => {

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
        // Saved
        // ====================================

        if (
          activeTab === "saved"
        ) {

          const response =
            await axios.get(
              "http://localhost:8080/api/saved-projects",
              {
                headers: {
                  Authorization:
                    `Bearer ${token}`,
                },
              }
            );


          const savedProjects =
            (response.data.data || [])
              .map(
                (saved) =>
                  saved.project
              )
              .filter(Boolean);


          setProjects(
            savedProjects
          );


          setSavedProjectIds(
            savedProjects.map(
              (project) =>
                project._id
            )
          );


          return;
        }


        // ====================================
        // Project API
        // ====================================

        let url =
          "http://localhost:8080/api/project/";


        if (
          activeTab === "active"
        ) {

          url =
            "http://localhost:8080/api/project/student?status=Active";

        }


        if (
          activeTab === "completed"
        ) {

          url =
            "http://localhost:8080/api/project/student?status=Completed";

        }


        // ====================================
        // Get Projects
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


        // ====================================
        // Get Saved IDs
        // ====================================

        await fetchSavedProjectIds(
          token
        );

      } catch (error) {

        console.error(
          "Failed to fetch projects:",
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


    fetchProjects();

  }, [activeTab]);


  // ========================================
  // Card Click
  // ========================================

  const handleCardClick = (
    project
  ) => {

    if (
      activeTab === "available"
    ) {

      setSelectedProject(
        project
      );

      setShowModal(true);

      return;
    }


    navigate(
      `/student/projects/${project._id}`
    );

  };


  // ========================================
  // Save Project
  // ========================================

  const handleSave = async (
    project
  ) => {

    try {

      setError("");


      const token =
        localStorage.getItem(
          "token"
        );


      await axios.post(
        `http://localhost:8080/api/saved-projects/${project._id}`,
        {},
        {
          headers: {
            Authorization:
              `Bearer ${token}`,
          },
        }
      );


      setSavedProjectIds(
        (currentIds) => {

          if (
            currentIds.includes(
              project._id
            )
          ) {

            return currentIds;

          }


          return [
            ...currentIds,
            project._id,
          ];

        }
      );

    } catch (error) {

      console.error(
        "Failed to save project:",
        error
      );


      setError(
        error.response?.data?.message ||
        "Failed to save project."
      );

    }

  };


  // ========================================
  // Remove Saved Project
  // ========================================

  const handleRemoveSaved = async (
    project
  ) => {

    try {

      setError("");


      const token =
        localStorage.getItem(
          "token"
        );


      await axios.delete(
        `http://localhost:8080/api/saved-projects/${project._id}`,
        {
          headers: {
            Authorization:
              `Bearer ${token}`,
          },
        }
      );


      setSavedProjectIds(
        (currentIds) =>
          currentIds.filter(
            (id) =>
              id !==
              project._id
          )
      );


      if (
        activeTab === "saved"
      ) {

        setProjects(
          (currentProjects) =>
            currentProjects.filter(
              (item) =>
                item._id !==
                project._id
            )
        );

      }

    } catch (error) {

      console.error(
        "Failed to remove saved project:",
        error
      );


      setError(
        error.response?.data?.message ||
        "Failed to remove saved project."
      );

    }

  };


  // ========================================
  // Apply To Project
  // ========================================

  const handleApply = async (
    project
  ) => {

    try {

      setError("");


      const token =
        localStorage.getItem(
          "token"
        );


      if (!token) {

        setError(
          "Please login to apply for a project."
        );

        return;

      }


      const response =
        await axios.post(
          "http://localhost:8080/api/applications",
          {
            projectId:
              project._id,
          },
          {
            headers: {
              Authorization:
                `Bearer ${token}`,
            },
          }
        );


      if (
        response.data.success
      ) {

        setError("");

        alert(
          "Application submitted successfully."
        );

      }

    } catch (error) {

      console.error(
        "Failed to apply for project:",
        error
      );


      setError(
        error.response?.data?.message ||
        "Failed to submit application."
      );

    }

  };


  // ========================================
  // Filter Projects
  // ========================================

  const filteredProjects =
    useMemo(() => {

      let data = [
        ...projects,
      ];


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


      if (skill) {

        data =
          data.filter(
            (project) =>
              project.requiredSkills?.includes(
                skill
              )
          );

      }


      if (duration) {

        data =
          data.filter(
            (project) =>
              project.duration ===
              duration
          );

      }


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

      <ProjectNav
        tabs={tabs}
        activeTab={activeTab}
        onTabChange={
          handleTabChange
        }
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


      {/* Error */}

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


      {/* Loading */}

      {loading && (

        <div className="text-center py-5">

          <Spinner
            animation="border"
          />

        </div>

      )}


      {/* Empty */}

      {!loading &&
        !error &&
        filteredProjects.length === 0 && (

          <div className="text-center py-5">

            <h4>

              {activeTab ===
                "saved"

                ? "No saved projects"

                : "No projects found"}

            </h4>


            <p className="text-muted">

              {activeTab ===
                "saved"

                ? "Projects you save will appear here."

                : "There are no projects available in this category."}

            </p>

          </div>

        )}


      {/* Cards */}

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

                    role="student"

                    tab={
                      activeTab
                    }

                    isSaved={
                      savedProjectIds.includes(
                        project._id
                      )
                    }

                    onCardClick={
                      handleCardClick
                    }

                    onSave={
                      handleSave
                    }

                    onRemoveSaved={
                      handleRemoveSaved
                    }

                    onApply={
                      handleApply
                    }
                  />

                </Col>

              )
            )}

          </Row>

        )}


      {/* Details Modal */}

      <ProjectDetailsModal
        show={
          showModal
        }

        onHide={() =>
          setShowModal(false)
        }

        project={
          selectedProject
        }

        role="student"

        onApply={
          handleApply
        }
      />

    </>

  );

};

export default StudentProjects;