import React from 'react';
import { Container, Row, Col, Card, Nav, Button } from 'react-bootstrap';
import {
  BsSpeedometer2,
  BsFolderCheck,
  BsPeople,
  BsChatDots,
  BsBell,
  BsGear,
  BsQuestionCircle,
  BsPerson,
  BsCalendarCheck,
  BsStar,
  BsCheckCircle,
  BsBuilding
} from 'react-icons/bs';
import '../../../assets/css/pages/mentor/Dashboard.css';

const MentorDashboard = () => {
  return (
    <div className="dashboard-page-container">
  
      {/* Main Content Area */}
      <div className="flex-grow-1 overflow-auto">
        <Container fluid className="p-3 p-md-4">
          {/* Top Banner */}
          <Card className="welcome-banner-card border-0 mb-4 shadow-sm">
            <Card.Body className="p-4">
              <div className="d-flex align-items-center">
                <div className="avatar-circle-lg rounded-circle bg-dark text-white d-flex align-items-center justify-content-center me-3 flex-shrink-0">
                  <BsPerson size={40} />
                </div>
                <div>
                  <span className="text-muted small d-block">Welcome back,</span>
                  <h3 className="fw-bold text-dark mb-2">Demo User</h3>
                  <div className="d-flex flex-wrap gap-4 text-muted text-xs">
                    <span>🎓 <strong>B.Tech CSE</strong><br />3rd Year</span>
                    <span>🏛️ <strong>GLA University</strong><br />Mathura, UP</span>
                  </div>
                </div>
              </div>
            </Card.Body>
          </Card>

          {/* Top Stat Metrics */}
          <Row className="g-3 mb-4">
            <Col xs={12} sm={6} md={3}>
              <Card className="border-0 shadow-sm stat-card-purple h-100">
                <Card.Body className="p-3">
                  <div className="stat-icon-wrapper icon-purple">
                    <BsPeople size={18} />
                  </div>
                  <h3 className="fw-bold text-dark mb-0">125</h3>
                  <span className="text-muted text-xs">Total Students</span>
                </Card.Body>
              </Card>
            </Col>

            <Col xs={12} sm={6} md={3}>
              <Card className="border-0 shadow-sm stat-card-blue h-100">
                <Card.Body className="p-3">
                  <div className="stat-icon-wrapper icon-blue">
                    <BsPerson size={18} />
                  </div>
                  <h3 className="fw-bold text-dark mb-0">32</h3>
                  <span className="text-muted text-xs">Active Students</span>
                </Card.Body>
              </Card>
            </Col>

            <Col xs={12} sm={6} md={3}>
              <Card className="border-0 shadow-sm stat-card-green h-100">
                <Card.Body className="p-3">
                  <div className="stat-icon-wrapper icon-green">
                    <BsCalendarCheck size={18} />
                  </div>
                  <h3 className="fw-bold text-dark mb-0">8</h3>
                  <span className="text-muted text-xs">Upcoming Sessions</span>
                </Card.Body>
              </Card>
            </Col>

            <Col xs={12} sm={6} md={3}>
              <Card className="border-0 shadow-sm stat-card-yellow h-100">
                <Card.Body className="p-3">
                  <div className="stat-icon-wrapper icon-yellow">
                    <BsStar size={18} />
                  </div>
                  <h3 className="fw-bold text-dark mb-0">4.8</h3>
                  <span className="text-muted text-xs">Average Rating</span>
                </Card.Body>
              </Card>
            </Col>
          </Row>

          {/* Dashboard Main Grid Section */}
          <Row className="g-4">
            {/* Left Section: Active Projects Grid */}
           

            {/* Right Section: Pending Requests & Recent Activities */}
           
          </Row>
        </Container>
      </div>
    </div>
  );
};

export default MentorDashboard;