import { Container, Row, Col, Card } from "react-bootstrap";
import "../../../assets/CSS/Public/Home/About.css";

const About = () => {
    return (
        <>
            {/* Statistics */}

            <section className="stats-section">

                <Container>

                    <Row>

                        <Col md={3}>
                            <div className="stat-box">
                                <h2>5000+</h2>
                                <p>Registered Students</p>
                            </div>
                        </Col>

                        <Col md={3}>
                            <div className="stat-box">
                                <h2>250+</h2>
                                <p>Industry Mentors</p>
                            </div>
                        </Col>

                        <Col md={3}>
                            <div className="stat-box">
                                <h2>150+</h2>
                                <p>Partner Companies</p>
                            </div>
                        </Col>

                        <Col md={3}>
                            <div className="stat-box">
                                <h2>800+</h2>
                                <p>Projects Completed</p>
                            </div>
                        </Col>

                    </Row>

                </Container>

            </section>

            {/* About */}

            <section id="About">
                <section className="about">

                <Container>

                    <Row className="align-items-center">

                        <Col lg={5}>

                            <span className="about-tag">

                                ABOUT C2I

                            </span>

                            <h5 className="EF">

                                Empowering Future
                                <br />


                                <span className="Leaders"> Leaders </span>

                                Today

                            </h5>

                            <p>

                                C2I is a unified platform that connects students, mentors, and <br />
                                companies to build skills, share knowledge, and create <br />  real-world
                                impact together.

                            </p>

                        </Col>

                        <Col lg={7}>

                            {/* <Row>

                                <Col md={6}>

                                    <Card className="about-card">

                                        <Card.Body>

                                            <div className="icon">

                                                🎯

                                            </div>

                                            <h4>

                                                Our Mission

                                            </h4>

                                            <p>

                                                Empower students with practical
                                                skills, mentorship and industry
                                                exposure.

                                            </p>

                                        </Card.Body>

                                    </Card>

                                </Col>

                                <Col md={6}>

                                    <Card className="about-card">

                                        <Card.Body>

                                            <div className="icon">

                                                🌎

                                            </div>

                                            <h4>

                                                Our Vision

                                            </h4>

                                            <p>

                                                Build a collaborative ecosystem
                                                connecting colleges with the
                                                professional world.

                                            </p>

                                        </Card.Body>

                                    </Card>

                                </Col>

                            </Row> */}
                            <Row className="h-100">

                                <Col md={6} className="mb-4 d-flex">

                                    <Card className="about-card w-100">

                                        <Card.Body>
                                            <div className="icon">🎯</div>

                                            <h4>
                                                Our Mission
                                            </h4>

                                            <p>
                                                Empower students with practical
                                                skills, mentorship and industry
                                                exposure.
                                            </p>

                                        </Card.Body>

                                    </Card>

                                </Col>


                                <Col md={6} className="mb-4 d-flex">

                                    <Card className="about-card w-100">

                                        <Card.Body>

                                            <div className="icon">🌎</div>

                                            <h4>
                                                Our Vision
                                            </h4>

                                            <p>
                                                Build a collaborative ecosystem
                                                connecting colleges with the
                                                professional world.
                                            </p>

                                        </Card.Body>

                                    </Card>

                                </Col>

                            </Row>
                        </Col>

                    </Row>

                </Container>

            </section>
            </section>

        </>
    );
};

export default About;