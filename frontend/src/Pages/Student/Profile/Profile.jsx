import React from "react";
import {useState} from 'react';
import { Row, Col } from "react-bootstrap";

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
const Dashboard = () => {
  const [isOpen,setIsOpen] = useState(true);
  return (
    <div className="dashboard">
      <div className="main-content">

        <ProfileBanner />
        <Stats />
        <AboutMe />
        {/* <Skills /> <br /> */}
        <FeaturedProjects />
        <Row className="mt-4">

          {/* Left Side */}
          <Col lg={9}>

            <Row>
              <Col lg={5}>
                <Education />
              </Col>

              <Col lg={7}>
                <Certificate />
              </Col>
            </Row>

            <Row className="mt-4">
              <Col lg={12}>
                <Review />
              </Col>
            </Row>

          </Col>

          {/* Right Side */}
          <Col lg={3}>
            <SocialLinks />
          </Col>

        </Row>
      </div>

    </div>
  );
};

export default Dashboard;