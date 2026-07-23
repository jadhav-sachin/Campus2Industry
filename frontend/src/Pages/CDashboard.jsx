import React from "react";
import {
  Container,
  Row,
  Col,
  Card,
  Form,
  InputGroup,
  Button
} from "react-bootstrap";

import {
  FaSearch,
  FaUserCircle,
  FaFolder,
  FaClipboardList,
  FaClock,
  FaHome,
  FaUser,
  FaProjectDiagram,
  FaCog
} from "react-icons/fa";

import "../assets/CSS/CDashboard.css";

function ClientDashboard() {
  return (
    <div className="dashboard">

      {/* Sidebar */}

      <div className="sidebar">

        <h3 className="logo">Campus2Industry</h3>

        <ul>
          <li><FaHome /> Dashboard</li>
          <li><FaUser /> Profile</li>
          <li><FaProjectDiagram /> Projects</li>
          <li><FaClipboardList /> Applications</li>
          <li><FaCog /> Settings</li>
        </ul>

      </div>

      {/* Main Content */}

      <div className="main-content">

        {/* Topbar */}

        <div className="topbar">

          <h3>
            Welcome Back,
            <span> Vaishnavi</span>
          </h3>

          <InputGroup className="searchBox">

            <InputGroup.Text>
              <FaSearch />
            </InputGroup.Text>

            <Form.Control
              placeholder="Search projects..."
            />

          </InputGroup>

          <FaUserCircle className="profileIcon" />

        </div>

        <Container fluid>

          {/* Welcome Card */}

          <Card className="welcomeCard">

            <Row className="align-items-center">

              <Col md={8}>

                <h2>Build Your Career 🚀</h2>

                <p>
                  Connect with mentors, companies and
                  real-world projects through Campus2Industry.
                </p>

              </Col>

              <Col md={4} className="text-end">

                <Button className="completeBtn">
                  Complete Profile
                </Button>

              </Col>

            </Row>

          </Card>

          {/* Stats */}

          <Row className="mt-4">

            <Col md={3}>
              <Card className="statCard">
                <FaFolder className="statIcon" />
                <h2>12</h2>
                <p>Total Projects</p>
              </Card>
            </Col>

            <Col md={3}>
              <Card className="statCard">
                <FaClipboardList className="statIcon" />
                <h2>5</h2>
                <p>Applications</p>
              </Card>
            </Col>

            <Col md={3}>
              <Card className="statCard">
                <FaClock className="statIcon" />
                <h2>3</h2>
                <p>Ongoing Projects</p>
              </Card>
            </Col>

            <Col md={3}>
              <Card className="statCard">
                <FaUser className="statIcon" />
                <h2>8</h2>
                <p>Mentors</p>
              </Card>
            </Col>

          </Row>

        </Container>

      </div>

    </div>
  );
}

export default ClientDashboard;