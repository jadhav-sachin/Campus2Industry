import { Row, Col, Card } from "react-bootstrap";
import "../../../assets/css/pages/Student/dashboard/StatsCards.css";

const StatsCards = ({ stats }) => {
  return (
    <Row className="g-4">
      {stats.map((item) => (
        <Col lg={4} md={6} sm={6} xs={12} key={item.title}>
          <Card className="stats-card border-0 shadow-sm">
            <Card.Body>
              <h3>{item.value}</h3>
              <p>{item.title}</p>
            </Card.Body>
          </Card>
        </Col>
      ))}
    </Row>
  );
};

export default StatsCards;