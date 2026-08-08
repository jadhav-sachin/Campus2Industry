import React from 'react';
import { Container, Row, Col, Card, Nav, Badge, Button } from 'react-bootstrap';

import {
  BsSpeedometer2,
  BsFolderCheck,
  BsPeople,
  BsBarChart,
  BsBell,
  BsGear,
  BsQuestionCircle,
  BsCheckCircle,
  BsPencil,
  BsEnvelope,
  BsTelephone,
  BsPerson
} from 'react-icons/bs';
import '../../assets/css/pages/profile/AdminProfile.css';

const AdminProfile = () => {
  return (
    <div className="admin-page-container">
   

      {/* Main Content Area */}
      <div className="flex-grow-1">
        {/* Top Header */}
        <div className="bg-white px-4 py-3 d-flex justify-content-between align-items-center border-bottom">
          <h5 className="m-0 d-lg-none fw-bold">Campus2Industry</h5>
          <div className="ms-auto d-flex align-items-center gap-2">
            <div className="header-avatar rounded-circle bg-dark text-white d-flex align-items-center justify-content-center">
              <BsPerson />
            </div>
            <span className="fw-medium text-dark small">Sachin Jadhav</span>
          </div>
        </div>

        <Container fluid className="p-4">
          {/* Admin Header Banner */}
          <Card className="admin-banner-card border-0 mb-4 text-white shadow-sm">
            <Card.Body className="p-4">
              <Row className="align-items-center">
                <Col md={12} lg={6} className="d-flex align-items-center mb-3 mb-lg-0">
                  <div className="banner-avatar rounded-circle bg-secondary d-flex align-items-center justify-content-center me-3 flex-shrink-0">
                    <BsPerson size={50} className="text-light" />
                  </div>
                  <div>
                    <h3 className="fw-bold mb-1">Admin User</h3>
                    <p className="banner-subtext mb-1 small">
                      Super Administrator
                    </p>
                    <div className="banner-contact-info d-flex flex-wrap gap-3 text-white-50">
                      <span>
                        <BsEnvelope className="me-1" /> admin@campus2industry.com
                      </span>
                      <span>
                        <BsTelephone className="me-1" /> +91 98765 43210
                      </span>
                    </div>
                    <div className="banner-joined-date text-white-50 mt-1">
                      Joined on 15 Jan 2024
                    </div>
                  </div>
                </Col>

                {/* Sub-cards inside Banner */}
                <Col md={12} lg={6}>
                  <Row className="g-2">
                    <Col xs={6} sm={3}>
                      <div className="banner-subcard p-2 rounded text-center">
                        <small className="banner-subcard-title d-block text-white-50">
                          Role
                        </small>
                        <span className="fw-semibold small">Super Admin</span>
                      </div>
                    </Col>
                    <Col xs={6} sm={3}>
                      <div className="banner-subcard p-2 rounded text-center">
                        <small className="banner-subcard-title d-block text-white-50">
                          Department
                        </small>
                        <span className="fw-semibold small">Platform Ops</span>
                      </div>
                    </Col>
                    <Col xs={6} sm={3}>
                      <div className="banner-subcard p-2 rounded text-center">
                        <small className="banner-subcard-title d-block text-white-50">
                          Access Level
                        </small>
                        <span className="fw-semibold small">Full Access</span>
                      </div>
                    </Col>
                    <Col xs={6} sm={3}>
                      <div className="banner-subcard p-2 rounded text-center">
                        <small className="banner-subcard-title d-block text-white-50">
                          Last Login
                        </small>
                        <span className="fw-semibold small">Today, 10:30 AM</span>
                      </div>
                    </Col>
                  </Row>
                </Col>
              </Row>
            </Card.Body>
          </Card>

          {/* Metric Cards Row */}
          <Row className="g-3 mb-4">
            {[
              { title: 'Total Users', value: '12,842', change: '↑ 12.5% this month' },
              { title: 'Projects Posted', value: '1,245', change: '↑ 8.3% this month' },
              { title: 'Total Students', value: '8,976', change: '↑ 15.7% this month' },
              { title: 'Active Mentors', value: '352', change: '↑ 5.1% this month' },
              { title: 'Active Clients', value: '428', change: '↑ 10.2% this month' }
            ].map((metric, idx) => (
              <Col key={idx} xs={12} sm={6} md={4} lg={2.4} className="metric-col">
                <Card className="border-0 shadow-sm h-100">
                  <Card.Body className="p-3">
                    <div className="d-flex align-items-center mb-2">
                      <div className="metric-icon-wrapper rounded p-2 me-2">
                        <BsPeople size={16} />
                      </div>
                      <span className="text-muted small fw-medium">{metric.title}</span>
                    </div>
                    <h4 className="fw-bold mb-1">{metric.value}</h4>
                    <span className="metric-change-text text-success small">
                      {metric.change}
                    </span>
                  </Card.Body>
                </Card>
              </Col>
            ))}
          </Row>

          {/* Details Section */}
          <Row className="g-3 mb-4">
            {/* About Me */}
            <Col lg={4} md={6}>
              <Card className="border-0 shadow-sm h-100">
                <Card.Body className="p-4">
                  <div className="d-flex justify-content-between align-items-center mb-3">
                    <h6 className="fw-bold mb-0">About Me</h6>
                    <Button variant="link" className="p-0 text-primary small text-decoration-none">
                      <BsPencil className="me-1" /> Edit
                    </Button>
                  </div>
                  <p className="text-muted small mb-4">
                    Super Administrator overseeing the Campus2Industry platform. Responsible for
                    managing users, projects, mentors, clients and ensuring smooth platform operations.
                  </p>
                  <div className="d-flex flex-column gap-2 small">
                    <div className="d-flex justify-content-between">
                      <span className="text-muted">Admin ID:</span>
                      <span className="fw-semibold">ADM-2024-001</span>
                    </div>
                    <div className="d-flex justify-content-between">
                      <span className="text-muted">Role:</span>
                      <span className="fw-semibold">Super Administrator</span>
                    </div>
                    <div className="d-flex justify-content-between">
                      <span className="text-muted">Department:</span>
                      <span className="fw-semibold">Platform Operations</span>
                    </div>
                    <div className="d-flex justify-content-between">
                      <span className="text-muted">Email:</span>
                      <span className="fw-semibold">admin@campus2industry.com</span>
                    </div>
                    <div className="d-flex justify-content-between">
                      <span className="text-muted">Phone:</span>
                      <span className="fw-semibold">+91 98765 43210</span>
                    </div>
                    <div className="d-flex justify-content-between">
                      <span className="text-muted">Location:</span>
                      <span className="fw-semibold">Pune, Maharashtra, India</span>
                    </div>
                    <div className="d-flex justify-content-between">
                      <span className="text-muted">Time Zone:</span>
                      <span className="fw-semibold">IST (UTC +5:30)</span>
                    </div>
                  </div>
                </Card.Body>
              </Card>
            </Col>

            {/* Admin Permissions */}
            <Col lg={4} md={6}>
              <Card className="border-0 shadow-sm h-100">
                <Card.Body className="p-4">
                  <h6 className="fw-bold mb-3">Admin Permissions</h6>
                  <div className="d-flex flex-column gap-3 small">
                    {[
                      'User Management',
                      'Project Management',
                      'Mentor Management',
                      'Client Management',
                      'Content Management',
                      'Reports & Analytics',
                      'Platform Settings',
                      'Audit Logs'
                    ].map((item, idx) => (
                      <div key={idx} className="d-flex justify-content-between align-items-center">
                        <span className="d-flex align-items-center gap-2">
                          <BsCheckCircle className="text-success" size={14} />
                          {item}
                        </span>
                        <span className="permission-access-text text-muted">
                          Full Access
                        </span>
                      </div>
                    ))}
                  </div>
                </Card.Body>
              </Card>
            </Col>

            {/* Security & Account Summary */}
            <Col lg={4} md={12}>
              <div className="d-flex flex-column gap-3 h-100">
                {/* Security & Login */}
                <Card className="border-0 shadow-sm">
                  <Card.Body className="p-4">
                    <div className="d-flex justify-content-between align-items-center mb-3">
                      <h6 className="fw-bold mb-0">Security & Login</h6>
                      <Button variant="link" className="p-0 text-primary small text-decoration-none">
                        <BsPencil className="me-1" /> Edit
                      </Button>
                    </div>
                    <div className="d-flex flex-column gap-2 small">
                      <div className="d-flex justify-content-between align-items-center">
                        <span className="text-muted">Password:</span>
                        <span>••••••••</span>
                      </div>
                      <div className="d-flex justify-content-between align-items-center">
                        <span className="text-muted">Two-Factor Auth:</span>
                        <Badge bg="success" className="bg-opacity-10 text-success fw-normal px-2">
                          Enabled
                        </Badge>
                      </div>
                      <div className="d-flex justify-content-between">
                        <span className="text-muted">Last Login:</span>
                        <span>Today, 10:30 AM</span>
                      </div>
                      <div className="d-flex justify-content-between">
                        <span className="text-muted">Login IP:</span>
                        <span>103.21.244.XX</span>
                      </div>
                      <div className="d-flex justify-content-between">
                        <span className="text-muted">Active Sessions:</span>
                        <span>2 Devices</span>
                      </div>
                    </div>
                    <Button variant="outline-secondary" size="sm" className="w-100 mt-3 text-dark border-light-subtle">
                      View Login History
                    </Button>
                  </Card.Body>
                </Card>

                {/* Account Summary */}
                <Card className="border-0 shadow-sm flex-grow-1">
                  <Card.Body className="p-4">
                    <h6 className="fw-bold mb-3">Account Summary</h6>
                    <div className="d-flex flex-column gap-2 small">
                      <div className="d-flex justify-content-between">
                        <span className="text-muted">Member Since:</span>
                        <span>15 Jan 2024</span>
                      </div>
                      <div className="d-flex justify-content-between">
                        <span className="text-muted">Account Type:</span>
                        <span>Super Administrator</span>
                      </div>
                      <div className="d-flex justify-content-between">
                        <span className="text-muted">Access Level:</span>
                        <span>Full Access</span>
                      </div>
                      <div className="d-flex justify-content-between align-items-center">
                        <span className="text-muted">Status:</span>
                        <Badge bg="success" className="px-2 fw-normal">
                          Active
                        </Badge>
                      </div>
                      <div className="d-flex justify-content-between">
                        <span className="text-muted">Department:</span>
                        <span>Platform Operations</span>
                      </div>
                    </div>
                  </Card.Body>
                </Card>
              </div>
            </Col>
          </Row>

          {/* Personal Information Bottom Section */}
          <Card className="border-0 shadow-sm">
            <Card.Body className="p-4">
              <div className="d-flex justify-content-between align-items-center mb-4">
                <h6 className="fw-bold mb-0">Personal Information</h6>
                <Button variant="outline-primary" size="sm" className="d-flex align-items-center gap-1">
                  <BsPencil size={12} /> Edit Information
                </Button>
              </div>

              <Row className="g-3 small">
                <Col md={6} lg={3}>
                  <div className="mb-3">
                    <span className="text-muted d-block mb-1">Full Name</span>
                    <strong className="text-dark">Admin User</strong>
                  </div>
                  <div className="mb-3">
                    <span className="text-muted d-block mb-1">Email</span>
                    <strong className="text-dark">admin@campus2industry.com</strong>
                  </div>
                  <div>
                    <span className="text-muted d-block mb-1">Phone Number</span>
                    <strong className="text-dark">+91 98765 43210</strong>
                  </div>
                </Col>

                <Col md={6} lg={3}>
                  <div className="mb-3">
                    <span className="text-muted d-block mb-1">Department</span>
                    <strong className="text-dark">Platform Management</strong>
                  </div>
                  <div>
                    <span className="text-muted d-block mb-1">Location</span>
                    <strong className="text-dark">Nashik, Maharashtra, India</strong>
                  </div>
                </Col>

                <Col md={6} lg={3}>
                  <div className="mb-3">
                    <span className="text-muted d-block mb-1">Role</span>
                    <strong className="text-dark">Super Administrator</strong>
                  </div>
                  <div className="mb-3">
                    <span className="text-muted d-block mb-1">Employee ID</span>
                    <strong className="text-dark">ADM-0001</strong>
                  </div>
                  <div>
                    <span className="text-muted d-block mb-1">Joining Date</span>
                    <strong className="text-dark">01 Jan 2026</strong>
                  </div>
                </Col>

                <Col md={6} lg={3}>
                  <div className="mb-3">
                    <span className="text-muted d-block mb-1">Last Login</span>
                    <strong className="text-dark">21 Jun 2026, 10:35 AM</strong>
                  </div>
                  <div>
                    <span className="text-muted d-block mb-1">Account Status</span>
                    <Badge bg="success" className="px-3 py-1">
                      Active
                    </Badge>
                  </div>
                </Col>
              </Row>
            </Card.Body>
          </Card>
        </Container>
      </div>
    </div>
  );
};

export default AdminProfile;