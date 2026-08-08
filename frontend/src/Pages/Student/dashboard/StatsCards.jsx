import { Row, Col, Card } from "react-bootstrap";

import {
    BsFolderCheck,
    BsBookmarkHeart,
    BsAward,
    BsCodeSlash,
} from "react-icons/bs";

import "../../../assets/css/pages/Student/dashboard/StatsCards.css";


const icons = {
    "Applied Projects": <BsFolderCheck />,
    "Saved Projects": <BsBookmarkHeart />,
    "Certificates": <BsAward />,
    "Skills": <BsCodeSlash />,
};


const StatsCards = ({ stats }) => {

    return (
        <Row className="g-3">

            {stats.map((item) => (

                <Col
                    lg={3}
                    md={6}
                    sm={6}
                    xs={12}
                    key={item.title}
                >

                    <Card className="stats-card">

                        <Card.Body>

                            <div className="stats-icon">
                                {icons[item.title]}
                            </div>

                            <h2>
                                {item.value}
                            </h2>

                            <p>
                                {item.title}
                            </p>

                        </Card.Body>

                    </Card>

                </Col>

            ))}

        </Row>
    );
};

export default StatsCards;