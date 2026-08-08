
import React from 'react';
import { Container, Row, Col, Card, Badge } from 'react-bootstrap';
import { 
  BsPerson, 
  BsGeoAlt, 
  BsGlobe, 
  BsLink45Deg, 
  BsCheckCircleFill,
  BsBuilding,
  BsPeople,
  BsCalendar3,
  BsEnvelope,
  BsFileBarGraph,
  BsLaptop,
  BsBriefcase,
  BsPersonCheck
} from 'react-icons/bs';
import '../../../assets/css/pages/Client/Profile.css';
import Footer from "../../public/Footer"

const Profile = () => {
  // Mock Data
  const stats = [
    { title: 'Projects Posted', count: '24', icon: <BsFileBarGraph />, bg: 'bg-soft-blue', color: 'text-primary' },
    { title: 'Active Projects', count: '12', icon: <BsLaptop />, bg: 'bg-soft-green', color: 'text-success' },
    { title: 'Applications Received', count: '1,842', icon: <BsBriefcase />, bg: 'bg-soft-purple', color: 'text-purple' },
    { title: 'Students Hired', count: '36', icon: <BsPersonCheck />, bg: 'bg-soft-orange', color: 'text-orange' }
  ];

  const projects = [
    { 
      title: 'AI-Powered Analytics Dashboard', 
      desc: 'Developing an AI analytics dashboard for real-time business insights.',
      tags: ['AI/ML', 'React', 'Python', 'AWS'],
      apps: 3, hired: 3, totalHired: 5, bg: '#1e3a8a'
    },
    { 
      title: 'E-Commerce Mobile App', 
      desc: 'Building a cross-platform e-commerce app with seamless user experience.',
      tags: ['Flutter', 'Node.js', 'MongoDB'],
      apps: 18, hired: 2, totalHired: 4, bg: '#7dd3fc'
    },
    { 
      title: 'Cloud Migration Platform', 
      desc: 'Automating cloud migration and infra management for enterprise clients.',
      tags: ['DevOps', 'AWS', 'Docker', 'Go'],
      apps: 0, hired: 0, totalHired: 3, bg: '#334155'
    }
  ];

  return (
    <div className="client-page-container">
    
      <Container fluid className="p-4 px-xl-5">
        
        {/* Main Hero Banner */}
        <div className="client-banner-wrapper mb-4 rounded-4 position-relative overflow-hidden shadow-sm">
          <div className="client-banner p-4 p-md-5 d-flex align-items-center h-100">
            <div className="d-flex flex-column flex-md-row align-items-center align-items-md-start gap-4 w-100 z-1">
              {/* Profile Logo */}
              <div className="client-avatar rounded-circle bg-black d-flex align-items-center justify-content-center flex-shrink-0 border border-4 border-dark">
                <BsPerson size={60} className="text-secondary" />
              </div>
              
              {/* Header Info */}
              <div className="text-center text-md-start text-white pt-md-2">
                <div className="d-flex align-items-center justify-content-center justify-content-md-start gap-2 mb-1">
                  <h2 className="fw-bold mb-0">ByteNova Solutions</h2>
                  <BsCheckCircleFill className="text-primary fs-5" />
                </div>
                <p className="text-white-50 mb-3 small">Building Digital Solutions. Empowering Future.</p>
                
                <div className="d-flex flex-wrap justify-content-center justify-content-md-start gap-3 text-white-50 text-xs">
                  <span className="d-flex align-items-center gap-1"><BsGeoAlt /> Bengaluru, Karnataka, India</span>
                  <span className="d-flex align-items-center gap-1"><BsGlobe /> www.bytenova.com</span>
                  <span className="d-flex align-items-center gap-1"><BsLink45Deg /> Software Development</span>
                </div>
              </div>
            </div>
          </div>
          {/* Decorative bars background */}
          <div className="banner-decoration d-none d-lg-block"></div>
        </div>

        {/* Tab Line Placeholder */}
        <div className="border-bottom mb-4 pb-2">
          <div className="active-tab-line border-primary border-bottom border-2 d-inline-block pb-2 px-3 fw-medium text-primary text-sm">
            Overview
          </div>
        </div>

        {/* Stats Row */}
        <Row className="g-3 mb-4">
          {stats.map((stat, idx) => (
            <Col sm={6} lg={3} key={idx}>
              <Card className="border-0 shadow-sm h-100 rounded-4">
                <Card.Body className="p-4 d-flex align-items-center gap-3">
                  <div className={`stat-icon-box rounded-3 d-flex align-items-center justify-content-center fs-5 ${stat.bg} ${stat.color}`}>
                    {stat.icon}
                  </div>
                  <div>
                    <h4 className="fw-bold mb-0 text-dark">{stat.count}</h4>
                    <span className="text-muted text-xs">{stat.title}</span>
                  </div>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>

        {/* Main 2-Column Layout */}
        <Row className="g-4">
          
          {/* Left Column (About & Projects) */}
          <Col lg={8} className="d-flex flex-column gap-4">
            
            {/* About Company */}
            <Card className="border-0 shadow-sm rounded-4">
              <Card.Body className="p-4">
                <h6 className="fw-bold mb-3">About Company</h6>
                <p className="text-muted text-sm mb-4">
                  ByteNova Solutions is a product engineering and digital transformation company. We build scalable web, mobile and AI-powered solutions for startups and enterprises worldwide.
                </p>
                
                <Row className="g-3 text-sm">
                  <Col sm={6} className="d-flex flex-column gap-3">
                    <div className="d-flex align-items-center">
                      <span className="text-muted w-50 d-flex align-items-center gap-2"><BsBuilding /> Industry</span>
                      <strong className="text-dark">Information Technology</strong>
                    </div>
                    <div className="d-flex align-items-center">
                      <span className="text-muted w-50 d-flex align-items-center gap-2"><BsPeople /> Company Size</span>
                      <strong className="text-dark">51 – 200 Employees</strong>
                    </div>
                    <div className="d-flex align-items-center">
                      <span className="text-muted w-50 d-flex align-items-center gap-2"><BsCalendar3 /> Founded</span>
                      <strong className="text-dark">2018</strong>
                    </div>
                  </Col>
                  <Col sm={6} className="d-flex flex-column gap-3">
                    <div className="d-flex align-items-center">
                      <span className="text-muted w-50 d-flex align-items-center gap-2"><BsGeoAlt /> Headquarters</span>
                      <strong className="text-dark">Bengaluru, Karnataka, India</strong>
                    </div>
                    <div className="d-flex align-items-center">
                      <span className="text-muted w-50 d-flex align-items-center gap-2"><BsGlobe /> Website</span>
                      <a href="#" className="text-primary text-decoration-none fw-medium">www.bytenova.com</a>
                    </div>
                    <div className="d-flex align-items-center">
                      <span className="text-muted w-50 d-flex align-items-center gap-2"><BsEnvelope /> Email</span>
                      <a href="mailto:hr@bytenova.com" className="text-primary text-decoration-none fw-medium">hr@bytenova.com</a>
                    </div>
                  </Col>
                </Row>
              </Card.Body>
            </Card>

            {/* Featured Projects */}
            <div>
              <div className="d-flex justify-content-between align-items-center mb-3">
                <h6 className="fw-bold mb-0">Featured Projects</h6>
                <a href="#" className="text-primary text-decoration-none text-xs fw-medium">View all projects →</a>
              </div>
              <Row className="g-3">
                {projects.map((proj, idx) => (
                  <Col md={4} sm={6} key={idx}>
                    <Card className="border-0 shadow-sm rounded-4 h-100 overflow-hidden project-card">
                      <div className="project-banner d-flex align-items-center justify-content-center" style={{ backgroundColor: proj.bg }}>
                        {/* Placeholder for project image/icon inside banner */}
                        <div className="bg-white p-2 rounded shadow-sm d-flex gap-1">
                           <span className="bg-primary px-1"></span>
                           <span className="bg-success px-1"></span>
                           <span className="bg-danger px-1"></span>
                        </div>
                      </div>
                      <Card.Body className="p-3 d-flex flex-column">
                        <h6 className="fw-bold text-sm mb-2">{proj.title}</h6>
                        <div className="d-flex flex-wrap gap-1 mb-2">
                          {proj.tags.map((tag, i) => (
                            <Badge bg="light" text="secondary" className="border fw-normal text-xs" key={i}>{tag}</Badge>
                          ))}
                        </div>
                        <p className="text-muted text-xs mb-3 flex-grow-1">{proj.desc}</p>
                        <div className="d-flex justify-content-between text-muted text-xs">
                          <span>📄 {proj.apps} Applications</span>
                          <span>👥 {proj.hired}/{proj.totalHired} Hired</span>
                        </div>
                      </Card.Body>
                    </Card>
                  </Col>
                ))}
              </Row>
            </div>
            
          </Col>

          {/* Right Column (Company Information Sidebar) */}
          <Col lg={4}>
            <Card className="border-0 shadow-sm rounded-4 h-100">
              <Card.Body className="p-4">
                <h6 className="fw-bold mb-4">Company Information</h6>
                
                <div className="d-flex flex-column gap-4">
                  <div>
                    <span className="text-muted text-xs d-block mb-1">Name</span>
                    <span className="text-dark text-sm fw-medium">ByteNova Solutions Private Limited</span>
                  </div>
                  <div>
                    <span className="text-muted text-xs d-block mb-1">CIN</span>
                    <span className="text-dark text-sm fw-medium">U72200KA2018PTC123456</span>
                  </div>
                  <div>
                    <span className="text-muted text-xs d-block mb-1">GST Number</span>
                    <span className="text-dark text-sm fw-medium">29ABCDE1234F1Z5</span>
                  </div>
                  <div>
                    <span className="text-muted text-xs d-block mb-1">PAN</span>
                    <span className="text-dark text-sm fw-medium">ABCDE1234F</span>
                  </div>
                  <div>
                    <span className="text-muted text-xs d-block mb-1">Office Address</span>
                    <span className="text-dark text-sm fw-medium lh-sm d-block">
                      91, 12th Main, HSR Layout,<br/>
                      Bengaluru, Karnataka - 560102
                    </span>
                  </div>
                  <div>
                    <span className="text-muted text-xs d-block mb-1">Contact Number</span>
                    <span className="text-dark text-sm fw-medium">+91 98765 43210</span>
                  </div>
                </div>
              </Card.Body>
            </Card>
          </Col>

        </Row>
      </Container>
      <Footer/>
    </div>
  );
};

export default Profile;