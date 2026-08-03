import React, { useState } from "react";
import {
  Container,
  Row,
  Col,
  Card,
  Badge,
  Button,
  Modal,
  Form,
} from "react-bootstrap";
import {
  BsSpeedometer2,
  BsFolderCheck,
  BsPeople,
  BsChatDots,
  BsBell,
  BsGear,
  BsQuestionCircle,
  BsPencil,
  BsPerson,
  BsStarFill,
  BsGeoAlt,
  BsLinkedin,
  BsCheckCircleFill,
  BsBoxArrowUpRight
} from 'react-icons/bs';
import '../../../assets/css/pages/mentor/Profile.css';

const MentorProfile = () => {

  const [show, setShow] = useState(false);

  const handleShow = () => setShow(true);
  const handleClose = () => setShow(false);

  return (
    <div className="mentor-page-container">


      {/* Main Content Area */}
      <div className="flex-grow-1 overflow-auto">
        {/* Header Bar */}


        <Container fluid className="p-3 p-md-4">
          {/* Main Hero Card Banner */}
          <Card className="mentor-banner-card border-0 mb-4  shadow-sm">
            <Card.Body className="p-4">
              <Row className="align-items-center g-3">
                {/* Profile Image & Main Info */}
                <Col lg={8} md={12} className="d-flex flex-column flex-sm-row align-items-center align-items-sm-start text-center text-sm-start">
                  <div className="mentor-avatar-lg rounded-circle bg-secondary d-flex align-items-center justify-content-center me-sm-4 mb-3 mb-sm-0 flex-shrink-0">
                    <BsPerson size={60} className="text-light" />
                  </div>
                  <div>
                    <div className="d-flex align-items-center justify-content-center justify-content-sm-start gap-2 mb-2">
                      <Badge className="top-rated-badge px-3 py-1">★ Top Rated Mentor</Badge>
                    </div>
                    <div className="d-flex align-items-center justify-content-center justify-content-sm-start gap-2">
                      <h3 className="fw-bold mb-0">Vijay Singhania</h3>
                      <BsCheckCircleFill className="text-primary" size={18} />
                    </div>
                    <p className=" mb-2 small">Senior Full Stack Developer @ Google</p>
                    <div className="d-flex flex-wrap justify-content-center justify-content-sm-start gap-3  text-xs mb-3">
                      <span>🎓 8+ Years of Experience | Mentoring since 2021</span>
                    </div>
                    <div className="d-flex flex-wrap justify-content-center justify-content-sm-start gap-3  text-xs mb-3">
                      <span><BsGeoAlt /> Bengaluru, Karnataka, India</span>
                      <span><BsLinkedin /> linkedin.com/in/arjunmehta</span>
                    </div>

                    {/* Skill Tags */}
                    <div className="d-flex flex-wrap justify-content-center justify-content-sm-start gap-2">
                      <span className="skill-tag-pill">Full Stack Development</span>
                      <span className="skill-tag-pill">System Design</span>
                      <span className="skill-tag-pill">AI/ML</span>
                      <span className="skill-tag-pill">Career Guidance</span>
                      <span className="skill-tag-pill">+2</span>
                    </div>
                  </div>
                </Col>

                {/* Right Action Buttons & Rating Box */}
                <Col lg={4} md={12} className="d-flex flex-column align-items-lg-end justify-content-center">
                  <div className="d-flex gap-2 mb-3 w-100 justify-content-lg-end">
                    <Button
                      variant="light"
                      size="sm"
                      className="fw-medium px-3"
                      onClick={handleShow}
                    >
                      <BsPencil className="me-1" size={12} />
                      Edit Profile
                    </Button>
                  </div>

                  {/* Rating Badge */}
                  <div className="rating-box p-3 text-center text-lg-end w-100" style={{ maxWidth: '240px' }}>
                    <div className="d-flex align-items-center justify-content-center justify-content-lg-end gap-1 mb-1">
                      <BsStarFill className="text-warning" size={14} />
                      <span className="fw-bold fs-5">4.9 / 5</span>
                    </div>
                    <div className="text-white-50 text-xs mb-1">(128 Reviews)</div>
                    <div className="text-warning text-xs">★★★★★</div>
                  </div>
                </Col>
              </Row>
            </Card.Body>
          </Card>

          {/* Quick Metrics Bar */}
          <Row className="g-2 g-md-3 mb-4">
            {[
              { label: 'Mentors Guided', val: '128', icon: '👥', bg: '#eef2ff' },
              { label: 'Projects Mentored', val: '64', icon: '📁', bg: '#e6f4ea' },
              { label: 'Rating', val: '4.9', icon: '⭐', bg: '#fef7e0' },
              { label: 'Response Rate', val: '98%', icon: '👁️', bg: '#f3e8ff' },
              { label: 'Years on Platform', val: '2', icon: '🕒', bg: '#fce8e6' }
            ].map((stat, idx) => (
              <Col key={idx} xs={6} sm={4} md={2.4} style={{ flex: '1 0 18%' }}>
                <Card className="border-0 shadow-sm text-center p-2 h-100">
                  <Card.Body className="p-2">
                    <div className="stat-card-icon" style={{ backgroundColor: stat.bg }}>
                      <span>{stat.icon}</span>
                    </div>
                    <h5 className="fw-bold mb-0">{stat.val}</h5>
                    <div className="text-muted text-xs">{stat.label}</div>
                  </Card.Body>
                </Card>
              </Col>
            ))}
          </Row>

          {/* Main 2-Column Section */}
          <Row className="g-3 mb-4">
            {/* Left Main Side: About & Core Expertise */}
            <Col lg={8}>
              <Row className="g-3">
                {/* About Me */}
                <Col md={6}>
                  <Card className="border-0 shadow-sm h-100">
                    <Card.Body className="p-4">
                      <h6 className="fw-bold mb-3">About Me</h6>
                      <p className="text-muted text-xs mb-4">
                        Passionate developer and mentor with 8+ years of experience building
                        scalable web applications and leading engineering teams. I love helping
                        students turn their ideas into real-world products and grow their careers in tech.
                      </p>
                      <div className="d-flex flex-column gap-3 text-xs">
                        <div className="d-flex justify-content-between">
                          <span className="text-muted">💼 Experience:</span>
                          <span className="fw-semibold">8+ Years</span>
                        </div>
                        <div className="d-flex justify-content-between">
                          <span className="text-muted">👤 Current Role:</span>
                          <span className="fw-semibold">Senior Full Stack Developer @ Google</span>
                        </div>
                        <div className="d-flex justify-content-between">
                          <span className="text-muted">🎓 Education:</span>
                          <span className="fw-semibold">B.Tech in Computer Science<br />IIT Bombay</span>
                        </div>
                        <div className="d-flex justify-content-between">
                          <span className="text-muted">🎯 Specialization:</span>
                          <span className="fw-semibold">Web Development, System Design, AI/ML</span>
                        </div>
                        <div className="d-flex justify-content-between">
                          <span className="text-muted">🌐 Languages:</span>
                          <span className="fw-semibold">English, Hindi</span>
                        </div>
                        <div className="d-flex justify-content-between">
                          <span className="text-muted">⏳ Mentoring Since:</span>
                          <span className="fw-semibold">2021</span>
                        </div>
                      </div>
                    </Card.Body>
                  </Card>
                </Col>

                {/* Core Expertise */}
                <Col md={6}>
                  <Card className="border-0 shadow-sm h-100">
                    <Card.Body className="p-4">
                      <div className="d-flex justify-content-between align-items-center mb-3">
                        <h6 className="fw-bold mb-0">Core Expertise</h6>
                        <Button variant="link" className="p-0 text-primary text-xs text-decoration-none">
                          Edit
                        </Button>
                      </div>

                      <div className="d-flex flex-column gap-2 text-xs">
                        {[
                          { title: 'Full Stack Development', color: '#2563eb' },
                          { title: 'React.js', color: '#06b6d4' },
                          { title: 'Node.js', color: '#16a34a' },
                          { title: 'System Design', color: '#d97706' },
                          { title: 'Database Design', color: '#6366f1' },
                          { title: 'REST APIs', color: '#22c55e' },
                          { title: 'AI / Machine Learning', color: '#ec4899' },
                          { title: 'DevOps Basics', color: '#0284c7' }
                        ].map((skill, idx) => (
                          <div key={idx} className="expertise-item d-flex align-items-center gap-2">
                            <span className="color-dot" style={{ backgroundColor: skill.color }}></span>
                            <span className="fw-medium text-dark">{skill.title}</span>
                          </div>
                        ))}
                      </div>
                      <Button variant="link" className="p-0 mt-3 text-primary text-xs text-decoration-none fw-medium">
                        View All Expertise →
                      </Button>
                    </Card.Body>
                  </Card>
                </Col>
              </Row>
            </Col>

            {/* Right Side Column: Education & Personal Details */}
            <Col lg={4}>
              <div className="d-flex flex-column gap-3 h-100">
                {/* Education */}
                <Card className="border-0 shadow-sm">
                  <Card.Body className="p-4">
                    <h6 className="fw-bold mb-3">Education</h6>
                    <div className="text-xs">
                      <strong className="d-block text-dark">Pune Institute of Technology</strong>
                      <span className="text-muted d-block mb-2">B.E. Computer Engineering</span>
                      <span className="text-muted d-block mb-2">2020 – 2024</span>
                      <span className="text-muted">CGPA: 8.45 / 10</span>
                    </div>
                  </Card.Body>
                </Card>

                {/* Personal Details */}
                <Card className="border-0 shadow-sm flex-grow-1">
                  <Card.Body className="p-4">
                    <div className="d-flex justify-content-between align-items-center mb-3">
                      <h6 className="fw-bold mb-0">Personal Details</h6>
                      <Button variant="link" className="p-0 text-primary text-xs text-decoration-none">
                        Edit
                      </Button>
                    </div>

                    <div className="d-flex flex-column gap-3 text-xs">
                      <div>
                        <span className="text-muted d-block">Email</span>
                        <span className="text-dark fw-medium">sachinkumar@gmail.com</span>
                      </div>
                      <div>
                        <span className="text-muted d-block">Phone</span>
                        <span className="text-dark fw-medium">+91 98765 43210</span>
                      </div>
                      <div>
                        <span className="text-muted d-block">Address</span>
                        <span className="text-dark fw-medium">Pune, Maharashtra, India</span>
                      </div>
                      <div>
                        <span className="text-muted d-block">Gender</span>
                        <span className="text-dark fw-medium">Male</span>
                      </div>
                      <div>
                        <span className="text-muted d-block">LinkedIn</span>
                        <a href="#" className="text-primary text-decoration-none">linkedin.com/in/sachinkumar</a>
                      </div>
                      <div>
                        <span className="text-muted d-block">GitHub</span>
                        <a href="#" className="text-primary text-decoration-none">github.com/sachinkumar</a>
                      </div>
                    </div>
                  </Card.Body>
                </Card>
              </div>
            </Col>
          </Row>

          {/* Featured Mentored Projects */}
          <div className="mb-4">
            <h6 className="fw-bold mb-3">Featured Mentored Projects</h6>
            <Row className="g-3">
              {[
                {
                  title: 'Campus Connect Platform',
                  tech: ['React', 'Node.js', 'MongoDB'],
                  desc: 'A platform connecting students and mentors for project collaboration.',
                  team: 'Team Project • 3 Mentees'
                },
                {
                  title: 'AI Resume Analyzer',
                  tech: ['Python', 'NLP', 'Flask'],
                  desc: 'AI-powered resume analyzer with smart suggestions and scoring.',
                  team: 'Team Project • 4 Mentees'
                },
                {
                  title: 'Task Management App',
                  tech: ['React Native', 'Firebase'],
                  desc: 'Cross-platform task management app with real-time sync.',
                  team: 'Team Project • 2 Mentees'
                }
              ].map((proj, idx) => (
                <Col key={idx} md={4} sm={6}>
                  <Card className="border-0 shadow-sm h-100 overflow-hidden">
                    <div className="project-card-image"></div>
                    <Card.Body className="p-3">
                      <h6 className="fw-bold mb-2">{proj.title}</h6>
                      <div className="d-flex gap-1 mb-2">
                        {proj.tech.map((t, i) => (
                          <span key={i} className="tech-badge">{t}</span>
                        ))}
                      </div>
                      <p className="text-muted text-xs mb-3">{proj.desc}</p>
                      <div className="text-muted text-xs">{proj.team}</div>
                    </Card.Body>
                  </Card>
                </Col>
              ))}
            </Row>
          </div>

          {/* Reviews & Recommendations */}
          <div>
            <div className="d-flex justify-content-between align-items-center mb-3">
              <h6 className="fw-bold mb-0">Reviews & Recommendations</h6>
              <Button variant="link" className="p-0 text-primary text-xs text-decoration-none">
                View all reviews
              </Button>
            </div>

            <Row className="g-3">
              {[
                {
                  name: 'Neha Sharma',
                  role: 'Project Manager at TCS',
                  bg: '#fee2e2',
                  color: '#ef4444',
                  initials: 'NS',
                  comment: 'Excellent communication and teamwork. Delivered the project on time with high quality.',
                  date: 'Reviewed on 28 Apr 2024'
                },
                {
                  name: 'Arjun Mehta',
                  role: 'Senior ML Engineer at Microsoft',
                  bg: '#dbeafe',
                  color: '#3b82f6',
                  initials: 'AM',
                  badge: 'Mentor',
                  comment: 'Sachin is a quick learner and shows great problem-solving skills. Very proactive and dedicated to his work.',
                  date: 'Reviewed on 28 Apr 2024'
                },
                {
                  name: 'Neha Sharma',
                  role: 'Project Manager at TCS',
                  bg: '#fee2e2',
                  color: '#ef4444',
                  initials: 'NS',
                  badge: 'Team Lead',
                  sub: 'Backend Developer',
                  comment: 'Excellent communication and teamwork. Delivered the project on time with high quality.',
                  date: 'Reviewed on 28 Apr 2024'
                }
              ].map((rev, idx) => (
                <Col key={idx} md={4} sm={12}>
                  <Card className="border-0 shadow-sm h-100">
                    <Card.Body className="p-3">
                      <div className="d-flex align-items-center justify-content-between mb-2">
                        <div className="d-flex align-items-center gap-2">
                          <div className="review-avatar" style={{ backgroundColor: rev.bg, color: rev.color }}>
                            {rev.initials}
                          </div>
                          <div>
                            <strong className="d-block text-dark text-xs">{rev.name}</strong>
                            <span className="text-muted text-xs">{rev.role}</span>
                          </div>
                        </div>
                        {rev.badge && <Badge bg="light" className="text-success border text-xs">{rev.badge}</Badge>}
                      </div>
                      <div className="text-warning text-xs mb-2">★★★★★</div>
                      <p className="text-muted text-xs mb-3">{rev.comment}</p>
                      <div className="text-muted text-xs" style={{ fontSize: '0.68rem' }}>{rev.date}</div>
                    </Card.Body>
                  </Card>
                </Col>
              ))}
            </Row>
          </div>
        </Container>
      </div>
      <Modal show={show} onHide={handleClose} centered size="lg">
        <Modal.Header closeButton>
          <Modal.Title>Edit Mentor Profile</Modal.Title>
        </Modal.Header>

        <Modal.Body>
          <Form>
            <Row>
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>Full Name</Form.Label>
                  <Form.Control defaultValue="Vijay Singhania" />
                </Form.Group>
              </Col>

              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>Email</Form.Label>
                  <Form.Control defaultValue="vijay@gmail.com" />
                </Form.Group>
              </Col>

              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>Phone</Form.Label>
                  <Form.Control defaultValue="+91 9876543210" />
                </Form.Group>
              </Col>

              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>Location</Form.Label>
                  <Form.Control defaultValue="Bengaluru, Karnataka" />
                </Form.Group>
              </Col>

              <Col md={12}>
                <Form.Group className="mb-3">
                  <Form.Label>Current Role</Form.Label>
                  <Form.Control defaultValue="Senior Full Stack Developer @ Google" />
                </Form.Group>
              </Col>

              <Col md={12}>
                <Form.Group className="mb-3">
                  <Form.Label>Education</Form.Label>
                  <Form.Control defaultValue="B.Tech in Computer Science - IIT Bombay" />
                </Form.Group>
              </Col>

              <Col md={12}>
                <Form.Group className="mb-3">
                  <Form.Label>Experience</Form.Label>
                  <Form.Control defaultValue="8+ Years" />
                </Form.Group>
              </Col>

              <Col md={12}>
                <Form.Group className="mb-3">
                  <Form.Label>Specialization</Form.Label>
                  <Form.Control defaultValue="Web Development, System Design, AI/ML" />
                </Form.Group>
              </Col>

              <Col md={12}>
                <Form.Group className="mb-3">
                  <Form.Label>Languages</Form.Label>
                  <Form.Control defaultValue="English, Hindi" />
                </Form.Group>
              </Col>

              <Col md={12}>
                <Form.Group className="mb-3">
                  <Form.Label>LinkedIn</Form.Label>
                  <Form.Control defaultValue="linkedin.com/in/arjunmehta" />
                </Form.Group>
              </Col>

              <Col md={12}>
                <Form.Group className="mb-3">
                  <Form.Label>About Me</Form.Label>
                  <Form.Control
                    as="textarea"
                    rows={4}
                    defaultValue="Passionate developer and mentor with 8+ years of experience building scalable web applications and helping students grow in their careers."
                  />
                </Form.Group>
              </Col>
            </Row>
          </Form>
        </Modal.Body>

        <Modal.Footer>
          <Button variant="secondary" onClick={handleClose}>
            Cancel
          </Button>

          <Button
            variant="primary"
            onClick={() => {
              alert("Profile Updated Successfully!");
              handleClose();
            }}
          >
            Save Changes
          </Button>
        </Modal.Footer>
      </Modal>
    </div>
  );
};

export default MentorProfile;