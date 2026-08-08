import React from "react";
import { Container } from "react-bootstrap";
import applicantsData from "../../../data/client/applicantsData";
import ProjectApplicantsCard from "./ProjectApplicantsCard";
import "../../../assets/css/pages/Client/Applicants/applicants.css";
import Footer from "../../public/Footer"
const Applicants = () => {
  return (
    <div>
      <Container fluid className="py-4 applicants-page">
        <div className="mb-4">
          <h2 className="fw-bold mb-1">Applicants</h2>
          <p className="text-muted mb-0">
            View and manage all applicants for your projects.
          </p>
        </div>

        {applicantsData.map((project) => (
          <ProjectApplicantsCard key={project.id} project={project} />
        ))}
      </Container>
      <Footer/>
    </div>
  );
};

export default Applicants;