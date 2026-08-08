import React from 'react';
import { Container, Row, Col, Card, ProgressBar } from 'react-bootstrap';
import { BsLightning, BsArrowRight } from 'react-icons/bs';
import { userStatsData, projectStatsData, quickAccessData, skillsData } from '../../data/admin/AdminData';
import '../../assets/css/pages/dashboard1/Dashboard.css';

const AdminDashboard = () => {
  return (
    <div className="dashboard-wrapper">
      <Container fluid className="px-4 dashboard-container">

        {/* 1. HERO BANNER */}
        <Card className="border-0 mb-4 position-relative overflow-hidden hero-card">
          <Card.Body>
            <Row className="align-items-center">
              <Col lg={6} md={12} className="mb-3 mb-lg-0">
                <h2 className="fw-bold mb-3 text-dark">
                  Welcome back, <br /> Admin!
                </h2>
                <p className="text-secondary mb-0" style={{ fontSize: '0.9rem', lineHeight: '1.5' }}>
                  Your leadership keeps Campus2Industry growing and empowering future innovators.
                </p>
              </Col>

              <Col lg={6} md={12}>
                <div className="p-4 text-white rounded-4 shadow-sm ms-auto quote-box">
                  <p className="fst-italic mb-3" style={{ fontSize: '0.95rem', lineHeight: '1.6' }}>
                    “Empowering students. Connecting industry. Building the future.”
                  </p>
                  <span className="d-block text-end opacity-75" style={{ fontSize: '0.8rem' }}>
                    — Campus2Industry
                  </span>
                </div>
              </Col>
            </Row>
          </Card.Body>
        </Card>

        {/* 2. USERS SECTION */}
        <div className="mb-4">
          <h5 className="fw-bold text-dark mb-3 d-flex align-items-center gap-2">
            <span className="dot-indicator"></span> Users
          </h5>
          <Row className="g-3">
            {userStatsData.map(({ id, title, count, bgClass, iconClass, Icon }) => (
              <Col key={id} lg={4} md={4} sm={12}>
                <Card className={`border-0 h-100 p-3 stat-card ${bgClass}`}>
                  <Card.Body className="p-0">
                    <div className="d-flex align-items-center gap-3">
                      <div className={`stat-icon-wrapper shadow-sm ${iconClass}`}>
                        <Icon size={24} />
                      </div>
                      <div>
                        <span className="text-secondary fw-semibold d-block mb-1" style={{ fontSize: '0.85rem' }}>
                          {title}
                        </span>
                        <h3 className="fw-bold text-dark m-0">{count}</h3>
                      </div>
                    </div>
                  </Card.Body>
                </Card>
              </Col>
            ))}
          </Row>
        </div>

        {/* 3. PROJECTS SECTION */}
        <div className="mb-4">
          <div className="d-flex justify-content-between align-items-center mb-3">
            <h5 className="fw-bold text-dark mb-0 d-flex align-items-center gap-2">
              <span className="square-indicator"></span> Projects
            </h5>
            <a href="#details" className="text-decoration-none text-secondary small fw-semibold">View Details</a>
          </div>

          <Row className="g-3">
            {projectStatsData.map(({ id, title, count, bgClass, iconClass, Icon }) => (
              <Col key={id} lg={3} md={6}>
                <Card className={`border-0 h-100 p-3 stat-card ${bgClass}`}>
                  <Card.Body className="p-0">
                    <div className="d-flex align-items-center gap-3">
                      <div className={`stat-icon-wrapper shadow-sm ${iconClass}`}>
                        <Icon size={22} />
                      </div>
                      <div>
                        <span className="text-secondary fw-semibold d-block mb-1" style={{ fontSize: '0.85rem' }}>
                          {title}
                        </span>
                        <h3 className="fw-bold text-dark m-0">{count}</h3>
                      </div>
                    </div>
                  </Card.Body>
                </Card>
              </Col>
            ))}
          </Row>
        </div>

        {/* 4. QUICK ACCESS & SKILLS SECTION */}
        <Row className="g-4">
          {/* Quick Access */}
          <Col lg={8} md={12}>
            <Card className="border-0 shadow-sm p-3 h-100" style={{ borderRadius: '16px' }}>
              <Card.Body>
                <h6 className="fw-bold text-dark mb-4 d-flex align-items-center gap-2">
                  <BsLightning className="text-warning" size={18} />
                  Quick Access
                </h6>
                <Row className="g-3">
                  {quickAccessData.map(({ id, title, subtitle, bgClass, iconClass, arrowClass, Icon }) => (
                    <Col key={id} md={6}>
                      <div className={`quick-access-item ${bgClass} d-flex align-items-center justify-content-between`}>
                        <div className="d-flex align-items-center gap-3">
                          <div className={`stat-icon-wrapper shadow-sm ${iconClass}`} style={{ width: 40, height: 40 }}>
                            <Icon size={18} />
                          </div>
                          <div>
                            <h6 className="fw-bold mb-0 text-dark" style={{ fontSize: '0.9rem' }}>{title}</h6>
                            <small className="text-secondary" style={{ fontSize: '0.75rem' }}>{subtitle}</small>
                          </div>
                        </div>
                        <div className={`quick-access-arrow ${arrowClass}`}>
                          <BsArrowRight />
                        </div>
                      </div>
                    </Col>
                  ))}
                </Row>
              </Card.Body>
            </Card>
          </Col>

          {/* Top Skills in Demand */}
          <Col lg={4} md={12}>
            <Card className="border-0 shadow-sm p-3 h-100" style={{ borderRadius: '16px' }}>
              <Card.Body>
                <h6 className="fw-bold text-dark mb-4">Top Skills in Demand</h6>
                {skillsData.map((skill, index) => (
                  <div key={skill.name} className={index !== skillsData.length - 1 ? 'mb-3' : ''}>
                    <span className="d-block text-secondary small mb-1 fw-semibold">{skill.name}</span>
                    <ProgressBar now={skill.value} className="custom-progress" variant={skill.variant} />
                  </div>
                ))}
              </Card.Body>
            </Card>
          </Col>
        </Row>

        {/* Footer */}
        <div className="text-center text-secondary mt-5 small">
          © 2026 Campus2Industry. All rights reserved.
        </div>

      </Container>
    </div>
  );
};

export default AdminDashboard;