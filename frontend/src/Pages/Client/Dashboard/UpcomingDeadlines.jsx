import React from "react";
import { Card, Button } from "react-bootstrap";
import {
    FaArrowRight,
    FaCalendarAlt
} from "react-icons/fa";

import "../../../assets/CSS/Pages/Client/Dashboard/UpcomingDeadlines.css";

const UpcomingDeadlines = () => {
    return (
        <Card className="deadline-card">

            <Card.Body>

                <div className="deadline-header">

                    <div>
                        <h5>Upcoming Deadlines</h5>
                        <p>Stay on top of your submissions</p>
                    </div>

                    <FaCalendarAlt className="deadline-header-icon" />

                </div>


                <div className="deadline-item">

                    <div className="deadline-date">
                        <strong>28</strong>
                        <span>JUL</span>
                    </div>

                    <div className="deadline-info">
                        <h6>Frontend Project</h6>
                        <p>Project submission</p>
                    </div>

                    <Button variant="light" size="sm">
                        View
                        <FaArrowRight />
                    </Button>

                </div>


                <div className="deadline-item">

                    <div className="deadline-date">
                        <strong>30</strong>
                        <span>JUL</span>
                    </div>

                    <div className="deadline-info">
                        <h6>React Assignment</h6>
                        <p>Assignment submission</p>
                    </div>

                    <Button variant="light" size="sm">
                        View
                        <FaArrowRight />
                    </Button>

                </div>


                <div className="deadline-item">

                    <div className="deadline-date">
                        <strong>02</strong>
                        <span>AUG</span>
                    </div>

                    <div className="deadline-info">
                        <h6>UI Design Task</h6>
                        <p>Design submission</p>
                    </div>

                    <Button variant="light" size="sm">
                        View
                        <FaArrowRight />
                    </Button>

                </div>

            </Card.Body>

        </Card>
    );
};

export default UpcomingDeadlines;