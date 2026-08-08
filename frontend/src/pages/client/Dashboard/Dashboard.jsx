// import React from "react";
// import "../../../assets/CSS/Pages/Client/Dashboard/Dashboard.css";
// import WelcomeCard from "./WelcomeCard";
// import UpcomingDeadlines from "./UpcomingDeadlines";
// import Stats from "./Stats";
// import { Row, Col } from "react-bootstrap";
// import Opportunities from "./Opportunities";

// const Dashboard = () => {
//     return (
//         <div className="dashboard">
//             <div className="dashboard-content">
//                 <Row className="mt-4">
//                     <Col lg={8}>
//                         <WelcomeCard />
//                     </Col>

//                     <Col lg={4}>
//                         <UpcomingDeadlines />
//                     </Col>

//                 </Row>

//                 {/* Stats */}
//                 <Row className="mt-4">
//                     <Col lg={12}>
//                         <Stats />
//                     </Col>
//                 </Row>

//                 {/* Opportunities */}
//                 <Row className="mt-4">
//                     <Col lg={12}>
//                         <Opportunities />
//                     </Col>
//                 </Row>
//             </div>

//         </div>
//     );
// };

// export default Dashboard;

import React from "react";
import "../../../assets/CSS/Pages/Client/Dashboard/Dashboard.css";
import WelcomeCard from "./WelcomeCard";
import UpcomingDeadlines from "./UpcomingDeadlines";
import Stats from "./Stats";
import { Container, Row, Col } from "react-bootstrap";
import Opportunities from "./Opportunities";

const Dashboard = () => {
    return (
        /* Removed the wrapper div that was breaking the flex system layout */
        <Container fluid className="dashboard-content pt-4 px-4">
            {/* Top Cards Row */}
            <Row className="g-4">
                <Col lg={8} md={12}>
                    <WelcomeCard />
                </Col>
                <Col lg={4} md={12}>
                    <UpcomingDeadlines />
                </Col>
            </Row>

            {/* Stats Row */}
            <Row className="mt-2 g-4">
                <Col xs={12}>
                    <Stats />
                </Col>
            </Row>

            {/* Opportunities Row */}
            <Row className="mt-2 g-4">
                <Col xs={12}>
                    <Opportunities />
                </Col>
            </Row>
        </Container>
    );
};

export default Dashboard;
