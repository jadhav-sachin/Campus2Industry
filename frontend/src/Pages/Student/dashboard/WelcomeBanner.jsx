import { Card, Row, Col, Button } from "react-bootstrap";
import "../../../assets/css/pages/Student/dashboard/WelcomeBanner.css";

const WelcomeBanner = ({ student }) => {
  return (
    <Card className="welcome-banner shadow-sm border-0">
      <Card.Body>
        <Row className="align-items-center">

          <Col xs="auto">
            <img
              src={student.avatar}
              alt={student.name}
              className="student-avatar"
            />
          </Col>

          <Col>
            <small className="welcome-text">Welcome Back,</small>

            <h3 className="student-name">{student.name}</h3>

            <div className="student-info">
              <span>🎓 {student.department}</span>
              <span>📅 {student.year}</span>
              <span>📍 {student.college}</span>
            </div>
          </Col>

        </Row>
      </Card.Body>
    </Card>
  );
};

export default WelcomeBanner;