import React from "react";
import { Card, Button } from "react-bootstrap";
import "../../../assets/CSS/Pages/Client/Dashboard/UpcomingDeadlines.css";

const UpcomingDeadlines = () => {
  return (
    <Card className="deadline-card">
      <Card.Body>

        <h4>Upcoming Deadlines</h4>

        <div className="deadline-item">
          <h6>Frontend Project</h6>
          <p>Submission: 28 July 2026</p>
          <Button variant="primary" size="sm">
            View
          </Button>
        </div>

        <hr />

        <div className="deadline-item">
          <h6>React Assignment</h6>
          <p>Submission: 30 July 2026</p>
          <Button variant="success" size="sm">
            View
          </Button>
        </div>

        <hr />

        <div className="deadline-item">
          <h6>UI Design Task</h6>
          <p>Submission: 02 August 2026</p>
          <Button variant="warning" size="sm">
            View
          </Button>
        </div>

      </Card.Body>
    </Card>
  );
};

export default UpcomingDeadlines;