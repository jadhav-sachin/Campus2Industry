import React from "react";
import Sidebar from "../../../Components/Sidebar";
import ProfileBanner from "./ProfileBanner";
import Stats from "./Stats";
import "../../../assets/CSS/Pages/Student/Profile/Dashboard.css";
import AboutMe from "./AboutMe";
import Skills from "./Skills";
import FeaturedProjects from "./FeaturedProjects";
import Education from "./Education";
import Certificate from "./Certificate";  
import SocialLinks from "./SocialLinks";
import { Row, Col } from "react-bootstrap";
import Review from "./Review";
import {useState} from 'react';

const Dashboard = () => {
  const [isOpen,setIsOpen] = useState(true);
  return (
    <div className="dashboard">

      <Sidebar isOpen={isOpen}                     
      toggleSidebar={() => setIsOpen(!isOpen)}
/>

      <div className="main-content">

        <ProfileBanner />
        <Stats />
        <AboutMe />
        <Skills /> <br />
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