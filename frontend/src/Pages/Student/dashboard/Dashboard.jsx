import { Container, Row, Col } from "react-bootstrap";

import WelcomeBanner from "./WelcomeBanner";
import StatsCards from "./StatsCards";
import RecentActivities from "./RecentActivities";
import QuickActions from "./QuickActions";

import "../../../assets/css/pages/Student/dashboard/Dashboard.css";

const Dashboard = () => {

    const student = {
        name: "Demo User",
        avatar: "https://via.placeholder.com/100"
    };

    const stats = [
        {
            title: "Applied Projects",
            value: 5
        },
        {
            title: "Saved Projects",
            value: 8
        },
        {
            title: "Certificates",
            value: 3
        },
        {
            title: "Skills",
            value: 12
        }
    ];

    const activities = [
        {
            id: 1,
            type: "session",
            title: "Session completed",
            description: "React mentoring session completed",
            time: "2h ago"
        },
        {
            id: 2,
            type: "saved",
            title: "Project saved",
            description: "You saved E-Commerce Platform",
            time: "5h ago"
        },
        {
            id: 3,
            type: "certificate",
            title: "Certificate earned",
            description: "JavaScript Fundamentals",
            time: "1d ago"
        },
        {
            id: 4,
            type: "mentor",
            title: "Mentor connected",
            description: "You connected with a new mentor",
            time: "2d ago"
        }
    ];

    return (
        <div className="student-dashboard">

            <Container fluid className="dashboard-container">

                {/* Welcome Banner */}
                <div className="welcome-section">
                    <WelcomeBanner student={student} />
                </div>


                {/* Statistics */}
                <div className="stats-section">
                    <StatsCards stats={stats} />
                </div>


                {/* Quick Actions + Recent Activities */}
                <Row className="dashboard-bottom-row">

                    <Col lg={7} className="dashboard-column">
                        <QuickActions />
                    </Col>

                    <Col lg={5} className="dashboard-column">
                        <RecentActivities
                            activities={activities}
                        />
                    </Col>

                </Row>

            </Container>

        </div>
    );
};

export default Dashboard;