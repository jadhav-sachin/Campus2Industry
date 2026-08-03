import {
  Container,
  Row,
  Col,
  Button,
  Card
} from "react-bootstrap";

import "../../../assets/CSS/Public/Home/Hero.css";

import hero from "../../../assets/Images/image.png";

const Hero = () => {

  return (

    <section id="Home">
      <section className="hero">

        <Container>

          <Row className="align-items-center">

            <Col lg={6}>

              <span className="tag">

                ✨ Bridging College to Industry

              </span>

              <h2>
                <strong>
                  Bridge the Gap Between
                  <br />


                  <span> College </span>

                  and
                  <span> Industry</span>

                </strong>
              </h2>

              <p>

                Connect students, mentors and companies on one intelligent <br />
                platform to learn, collaborate on real-world projects and <br />
                discover internship opportunities.

              </p>

              <div className="buttons">

                {/* <Button className="start-btn">

                Get Started →

              </Button>

              <Button
                variant="light"
                className="feature-btn"
              >

                Explore Features →

              </Button> */}

              </div>

              <Row className="g-3 mt-5">

                <Col md={4}>

                  <Card className="count-card">

                    <Card.Body>

                      <h3>1000+</h3>

                      <p>Students</p>

                    </Card.Body>

                  </Card>

                </Col>

                <Col md={4}>

                  <Card className="count-card">

                    <Card.Body>

                      <h3>100+</h3>

                      <p>Mentors</p>

                    </Card.Body>

                  </Card>

                </Col>

                <Col md={4}>

                  <Card className="count-card">

                    <Card.Body>

                      <h3>50+</h3>

                      <p>Companies</p>

                    </Card.Body>

                  </Card>

                </Col>

              </Row>

            </Col>

            <Col lg={6} className="text-center">

              <img
                src={hero}
                alt="Hero"
                className="hero-img"
              />

            </Col>

          </Row>

        </Container>

      </section>
    </section>

  );

};

export default Hero;