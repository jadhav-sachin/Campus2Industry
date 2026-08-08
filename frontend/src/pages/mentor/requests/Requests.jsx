import React, { useState } from 'react';
import { Container, Row, Col, Card, Badge, Button } from 'react-bootstrap';
import { 
  BsPerson, 
  BsEye, 
  BsCheckLg, 
  BsXLg, 
  BsClockHistory 
} from 'react-icons/bs';
import '../../../assets/css/pages/mentor/Requests.css' // Make sure the CSS file is in the same folder!

const Requests = () => {
  // Mock data for student requests
  const [requests, setRequests] = useState([
    {
      id: 1,
      studentName: 'Rahul Verma',
      course: 'B.E. Computer Engineering',
      projectTitle: 'AI-Based Resume Analyzer',
      techStack: ['Python', 'NLP', 'React'],
      requestDate: '2 hours ago',
      status: 'Pending'
    },
    {
      id: 2,
      studentName: 'Sneha Patil',
      course: 'MCA',
      projectTitle: 'Smart Campus Connect',
      techStack: ['Node.js', 'MongoDB', 'Express'],
      requestDate: '5 hours ago',
      status: 'Pending'
    },
    {
      id: 3,
      studentName: 'Amit Desai',
      course: 'B.Tech IT',
      projectTitle: 'Blockchain Voting System',
      techStack: ['Solidity', 'Ethereum', 'Web3.js'],
      requestDate: '1 day ago',
      status: 'Pending'
    }
  ]);

  return (
    <div className="requests-page-container">
      <div className="flex-grow-1 py-4">
        <Container fluid className="px-4">
          
          {/* Page Header */}
          <div className="d-flex justify-content-between align-items-center mb-4">
            <div>
              <h4 className="fw-bold mb-1">Project Requests</h4>
              <p className="text-muted small mb-0">Manage incoming mentorship and project requests from students.</p>
            </div>
            <Badge bg="primary" className="px-3 py-2 rounded-pill">
              {requests.length} New Requests
            </Badge>
          </div>

          {/* Requests List */}
          <Card className="border-0 shadow-sm rounded-4">
            <Card.Body className="p-0">
              {requests.map((req, index) => (
                <div 
                  key={req.id} 
                  className={`request-list-item p-4 ${index !== requests.length - 1 ? 'border-bottom' : ''}`}
                >
                  <Row className="align-items-center g-3">
                    
                    {/* Student Info */}
                    <Col md={4} className="d-flex align-items-center gap-3">
                      <div className="request-avatar bg-light text-secondary rounded-circle d-flex justify-content-center align-items-center flex-shrink-0">
                        <BsPerson size={24} />
                      </div>
                      <div>
                        <h6 className="fw-bold mb-1">{req.studentName}</h6>
                        <span className="text-muted small">{req.course}</span>
                      </div>
                    </Col>

                    {/* Project Details */}
                    <Col md={4}>
                      <div className="mb-1">
                        <strong className="text-dark small">Project: </strong>
                        <span className="fw-medium text-primary small">{req.projectTitle}</span>
                      </div>
                      <div className="d-flex gap-1 flex-wrap">
                        {req.techStack.map((tech, i) => (
                          <span key={i} className="tech-badge-small">{tech}</span>
                        ))}
                      </div>
                    </Col>

                    {/* Actions & Time */}
                    <Col md={4} className="d-flex flex-column align-items-md-end justify-content-center gap-2">
                      <div className="d-flex gap-2 w-100 justify-content-md-end">
                        <Button variant="outline-primary" size="sm" className="action-btn">
                          <BsEye className="me-1" /> View
                        </Button>
                        <Button variant="success" size="sm" className="action-btn text-white">
                          <BsCheckLg className="me-1" /> Accept
                        </Button>
                        <Button variant="outline-danger" size="sm" className="action-btn">
                          <BsXLg />
                        </Button>
                      </div>
                      <div className="text-muted small d-flex align-items-center gap-1 mt-1">
                        <BsClockHistory size={12} /> Requested {req.requestDate}
                      </div>
                    </Col>

                  </Row>
                </div>
              ))}
            </Card.Body>
          </Card>

        </Container>
      </div>
    </div>
    
  );
};

export default Requests;