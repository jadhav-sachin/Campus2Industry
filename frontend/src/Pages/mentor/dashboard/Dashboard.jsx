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
            <Col lg={8}>
              <Row className="g-3">
                {/* Project Card 1 */}
                <Col md={6}>
                  <Card className="border-0 shadow-sm h-100">
                    <Card.Body className="p-4 d-flex flex-column justify-content-between">
                      <div>
                        <div className="d-flex align-items-center gap-2 mb-2">
                          <span className="company-logo-badge bg-danger bg-opacity-10 text-danger">G</span>
                          <span className="fw-semibold text-dark small">Google</span>
                        </div>
                        <h6 className="fw-bold text-dark mb-2">AI Resume Analyzer</h6>
                        <p className="text-muted text-xs mb-3">
                          Build an AI-powered resume analyzer that provides smart suggestions.
                        </p>
                        <div className="d-flex flex-wrap gap-1 mb-4">
                          <span className="tech-tag">React</span>
                          <span className="tech-tag">Node.js</span>
                          <span className="tech-tag">OpenAI</span>
                          <span className="tech-tag">Tailwind</span>
                        </div>
                      </div>

                      <div>
                        <div className="d-flex justify-content-between align-items-center text-xs mb-3">
                          <div>
                            <span className="fw-bold text-success d-block">₹25,000</span>
                            <span className="text-muted">Stipend</span>
                          </div>
                          <div className="text-center">
                            <span className="fw-semibold text-dark d-block">3 Months</span>
                            <span className="text-muted">Duration</span>
                          </div>
                          <div className="text-end">
                            <span className="fw-bold text-danger d-block">5 Days Left</span>
                            <span className="text-muted">Deadline</span>
                          </div>
                        </div>
                        <Button variant="outline-primary" className="w-100 continue-btn size-sm">
                          Continue
                        </Button>
                      </div>
                    </Card.Body>
                  </Card>
                </Col>

                {/* Project Card 2 */}
                <Col md={6}>
                  <Card className="border-0 shadow-sm h-100">
                    <Card.Body className="p-4 d-flex flex-column justify-content-between">
                      <div>
                        <div className="d-flex align-items-center gap-2 mb-2">
                          <span className="company-logo-badge bg-primary bg-opacity-10 text-primary">SI</span>
                          <span className="fw-semibold text-dark small">SmartInternz</span>
                        </div>
                        <h6 className="fw-bold text-dark mb-2">Campus Event Management System</h6>
                        <p className="text-muted text-xs mb-3">
                          Develop a full-stack platform to manage events, registrations.
                        </p>
                        <div className="d-flex flex-wrap gap-1 mb-4">
                          <span className="tech-tag">MERN Stack</span>
                          <span className="tech-tag">MongoDB</span>
                          <span className="tech-tag">Express</span>
                        </div>
                      </div>

                      <div>
                        <div className="d-flex justify-content-between align-items-center text-xs mb-3">
                          <div>
                            <span className="fw-bold text-success d-block">₹15,000</span>
                            <span className="text-muted">Stipend</span>
                          </div>
                          <div className="text-center">
                            <span className="fw-semibold text-dark d-block">2 Months</span>
                            <span className="text-muted">Duration</span>
                          </div>
                          <div className="text-end">
                            <span className="fw-bold text-danger d-block">8 Days Left</span>
                            <span className="text-muted">Deadline</span>
                          </div>
                        </div>
                        <Button variant="outline-primary" className="w-100 continue-btn size-sm">
                          Continue
                        </Button>
                      </div>
                    </Card.Body>
                  </Card>
                </Col>

                {/* Project Card 3 */}
                <Col md={6}>
                  <Card className="border-0 shadow-sm h-100">
                    <Card.Body className="p-4 d-flex flex-column justify-content-between">
                      <div>
                        <div className="d-flex align-items-center gap-2 mb-2">
                          <span className="company-logo-badge bg-purple bg-opacity-10 text-primary">C</span>
                          <span className="fw-semibold text-dark small">CodeClause</span>
                        </div>
                        <h6 className="fw-bold text-dark mb-2">E-commerce Website</h6>
                        <p className="text-muted text-xs mb-3">
                          Create a responsive e-commerce website with modern UI and payments.
                        </p>
                        <div className="d-flex flex-wrap gap-1 mb-4">
                          <span className="tech-tag">React</span>
                          <span className="tech-tag">Node.js</span>
                        </div>
                      </div>

                      <div>
                        <div className="d-flex justify-content-between align-items-center text-xs mb-3">
                          <div>
                            <span className="fw-bold text-success d-block">₹30,000</span>
                            <span className="text-muted">Stipend</span>
                          </div>
                          <div className="text-center">
                            <span className="fw-semibold text-dark d-block">3 Months</span>
                            <span className="text-muted">Duration</span>
                          </div>
                        </div>
                        <Button variant="outline-primary" className="w-100 continue-btn size-sm">
                          Continue
                        </Button>
                      </div>
                    </Card.Body>
                  </Card>
                </Col>

                {/* Project Card 4 */}
                <Col md={6}>
                  <Card className="border-0 shadow-sm h-100">
                    <Card.Body className="p-4 d-flex flex-column justify-content-between">
                      <div>
                        <div className="d-flex align-items-center gap-2 mb-2">
                          <span className="company-logo-badge bg-purple bg-opacity-10 text-primary">C</span>
                          <span className="fw-semibold text-dark small">CodeClause</span>
                        </div>
                        <h6 className="fw-bold text-dark mb-2">E-commerce Website</h6>
                        <p className="text-muted text-xs mb-3">
                          Create a responsive e-commerce website with modern UI and payments.
                        </p>
                        <div className="d-flex flex-wrap gap-1 mb-4">
                          <span className="tech-tag">React</span>
                          <span className="tech-tag">Node.js</span>
                        </div>
                      </div>

                      <div>
                        <div className="d-flex justify-content-between align-items-center text-xs mb-3">
                          <div>
                            <span className="fw-bold text-success d-block">₹30,000</span>
                            <span className="text-muted">Stipend</span>
                          </div>
                          <div className="text-center">
                            <span className="fw-semibold text-dark d-block">3 Months</span>
                            <span className="text-muted">Duration</span>
                          </div>
                        </div>
                        <Button variant="outline-primary" className="w-100 continue-btn size-sm">
                          Continue
                        </Button>
                      </div>
                    </Card.Body>
                  </Card>
                </Col>
              </Row>
            </Col>

            {/* Right Section: Pending Requests & Recent Activities */}
            <Col lg={4}>
              <div className="d-flex flex-column gap-4">
                {/* Pending Requests Box */}
                <div>
                  <h6 className="fw-bold text-dark mb-3">Pending Requests</h6>

                  <div className="d-flex flex-column gap-3">
                    <Card className="border-0 shadow-sm">
                      <Card.Body className="p-3">
                        <strong className="d-block text-dark small">Neha Joshi</strong>
                        <span className="text-muted text-xs d-block mb-1">
                          Computer Engineering • Third Year
                        </span>
                        <p className="text-muted text-xs mb-3">
                          I would like guidance on full stack development...
                        </p>
                        <Button variant="outline-success" size="sm" className="px-3">
                          View
                        </Button>
                      </Card.Body>
                    </Card>

                    <Card className="border-0 shadow-sm">
                      <Card.Body className="p-3">
                        <strong className="d-block text-dark small">Siddharth Rane</strong>
                        <span className="text-muted text-xs d-block mb-1">
                          Information Technology • Second Year
                        </span>
                        <p className="text-muted text-xs mb-3">
                          Need help with DSA and placement strategy.
                        </p>
                        <Button variant="outline-success" size="sm" className="px-3">
                          View
                        </Button>
                      </Card.Body>
                    </Card>
                  </div>
                </div>

                {/* Recent Activities Box */}
                <Card className="border-0 shadow-sm">
                  <Card.Body className="p-3">
                    <div className="d-flex justify-content-between align-items-center mb-3">
                      <h6 className="fw-bold text-dark mb-0">Recent Activities</h6>
                      <Button variant="link" className="p-0 text-primary text-xs text-decoration-none">
                        View All
                      </Button>
                    </div>

                    <div className="d-flex flex-column gap-3 text-xs">
                      {/* Activity 1 */}
                      <div className="d-flex align-items-start gap-2">
                        <div className="activity-icon-bg">
                          <BsPerson size={14} />
                        </div>
                        <div className="flex-grow-1">
                          <strong className="d-block text-dark">New student registered</strong>
                          <span className="text-muted">Rahul Sharma joined the platform</span>
                        </div>
                        <span className="text-muted text-xs">10 min ago</span>
                      </div>

                      {/* Activity 2 */}
                      <div className="d-flex align-items-start gap-2">
                        <div className="activity-icon-bg">
                          <BsBuilding size={14} />
                        </div>
                        <div className="flex-grow-1">
                          <strong className="d-block text-dark">New company registered</strong>
                          <span className="text-muted">TechSoft Solutions joined the platform</span>
                        </div>
                        <span className="text-muted text-xs">35 min ago</span>
                      </div>

                      {/* Activity 3 */}
                      <div className="d-flex align-items-start gap-2">
                        <div className="activity-icon-bg text-success bg-success bg-opacity-10">
                          <BsCheckCircle size={14} />
                        </div>
                        <div className="flex-grow-1">
                          <strong className="d-block text-dark">New project posted</strong>
                          <span className="text-muted">AI Chatbot Development posted by TechSoft</span>
                        </div>
                        <span className="text-muted text-xs">1 hr ago</span>
                      </div>

                      {/* Activity 4 */}
                      <div className="d-flex align-items-start gap-2">
                        <div className="activity-icon-bg">
                          <BsPerson size={14} />
                        </div>
                        <div className="flex-grow-1">
                          <strong className="d-block text-dark">New application submitted</strong>
                          <span className="text-muted">Priya Singh applied for Data Analyst Intern</span>
                        </div>
                        <span className="text-muted text-xs">2 hr ago</span>
                      </div>
                    </div>
                  </Card.Body>
                </Card>
              </div>
            </Col>
          </Row>
        </Container>
      </div>
    </div>
  );
};

export default MentorDashboard;