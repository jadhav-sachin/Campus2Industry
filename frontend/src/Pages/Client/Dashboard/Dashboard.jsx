import React from "react";
import Sidebar from "./Sidebar";
import Topbar from "./Topbar";
import "../../assets/CSS/CDashboard/Dashboard.css";
import WelcomeCard from "./WelcomeCard";
import UpcomingDeadlines from "./UpcomingDeadlines";
import Stats from "./Stats";
import { Row, Col } from "react-bootstrap";
import Opportunities from "./Opportunities";

const Dashboard = () => {
    return (
        <div className="dashboard">
            <Sidebar />
            <div className="dashboard-content">

                <Topbar />

                {/* Welcome + Deadlines */}
                <Row className="mt-4">

                    <Col lg={8}>
                        <WelcomeCard />
                    </Col>

                    <Col lg={4}>
                        <UpcomingDeadlines />
                    </Col>

                </Row>

                {/* Stats */}
                <Row className="mt-4">
                    <Col lg={12}>
                        <Stats />
                    </Col>
                </Row>

                {/* Opportunities */}
                <Row className="mt-4">
                    <Col lg={12}>
                        <Opportunities />
                    </Col>
                </Row>
            </div>

        </div>
    );
};

export default Dashboard;