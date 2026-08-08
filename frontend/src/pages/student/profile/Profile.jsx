import React, { useEffect, useState } from "react";
import { Row, Col, Spinner, Alert } from "react-bootstrap";
import axios from "axios";

import ProfileBanner from "./ProfileBanner";
import Stats from "./Stats";
import AboutMe from "./AboutMe";
import Skills from "./Skills";
import FeaturedProjects from "./FeaturedProjects";
import Education from "./Education";
import Certificate from "./Certificate";
import SocialLinks from "./SocialLinks";
import Review from "./Review";

import "../../../assets/CSS/Pages/Student/Profile/Dashboard.css";

const Profile = () => {
  // Store student profile returned from backend
  const [profile, setProfile] = useState(null);

  // Loading state
  const [loading, setLoading] = useState(true);

  // Error state
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        setLoading(true);
        setError("");

        // Get JWT from existing authentication storage
        const token = localStorage.getItem("token");

        if (!token) {
          setError("You are not authenticated.");
          return;
        }

        // Call Student Profile API
        const response = await axios.get(
          "http://localhost:5000/api/student/profile",
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        // Store profile data
        setProfile(response.data.data);
      } catch (error) {
        console.error("Failed to fetch student profile:", error);

        setError(
          error.response?.data?.message ||
          "Failed to load student profile."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, []);

  // Loading state
  if (loading) {
    return (
      <div className="d-flex justify-content-center align-items-center p-5">
        <Spinner animation="border" />
      </div>
    );
  }

  // Error state
  if (error) {
    return (
      <Alert variant="danger" className="m-4">
        {error}
      </Alert>
    );m
  }

  // If API returned no profile
  if (!profile) {
    return (
      <Alert variant="info" className="-4">
        Student profile not found.
      </Alert>
    );
  }

  return (
    <>
      {/* Profile Banner */}
      <ProfileBanner profile={profile} />

      {/* Statistics */}
      <Stats />

      {/* About Me */}
      <AboutMe bio={profile.bio} />

      {/* Skills */}
      <Skills skills={profile.skills} />

      {/* Featured Projects */}
      <FeaturedProjects />

      {/* Education + Certificate */}
      <Row className="mt-4">
        {/* Left Side */}
        <Col lg={9}>
          <Row>
            <Col lg={5}>
              <Education
                collegeName={profile.collegeName}
                department={profile.department}
                academicYear={profile.academicYear}
              />
            </Col>

            <Col lg={7}>
              <Certificate
                certifications={profile.certifications}
              />
            </Col>
          </Row>

          {/* Reviews */}
          <Row className="mt-4">
            <Col lg={12}>
              <Review />
            </Col>
          </Row>
        </Col>

        {/* Right Side */}
        <Col lg={3}>
          <SocialLinks
            linkedIn={profile.linkedIn}
            github={profile.github}
            portfolioLink={profile.portfolioLink}
          />
        </Col>
      </Row>
    </>
  );
};

export default Profile;