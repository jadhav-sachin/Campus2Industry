import React from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

import {
    Container,
    Row,
    Col,
    Card,
    Button,
    Navbar
} from "react-bootstrap";

import {
    FaUserGraduate,
    FaChalkboardTeacher,
    FaBuilding,
    FaCheckCircle
} from "react-icons/fa";

import logo from "../../assets/images/CommonImages/FinalLogo.png";
import "../../assets/css/SelectionPage.css";

const SelectionPage = () => {

    const navigate = useNavigate();

    const updateRole = async (role, profile) => {
        try {

            const token = localStorage.getItem("token");

            await axios.put(
                "http://localhost:8080/api/auth/role",
                { role },
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            localStorage.setItem("role", role);

            navigate(profile);

        } catch (error) {

            console.log(error);
            alert("Failed to update role");

        }
    };

    return (
        <>

            {/* ================= NAVBAR ================= */}

            <Navbar className="topbar">
                <Container className="justify-content-center">

                    <Navbar.Brand>
                        <img
                            src={logo}
                            alt="Campus2Industry"
                            className="logo"
                        />
                    </Navbar.Brand>

                </Container>
            </Navbar>


            {/* ================= MAIN CONTENT ================= */}

            <Container className="my-5 pt-5">

                {/* ================= STEPPER ================= */}

                <div className="stepper">

                    <div className="step activeStep">
                        <div className="stepCircle">1</div>
                        <p>Choose Role</p>
                    </div>

                    <div className="stepLine"></div>

                    <div className="step">
                        <div className="stepCircle">2</div>
                        <p>Complete Profile</p>
                    </div>

                    <div className="stepLine"></div>

                    <div className="step">
                        <div className="stepCircle">3</div>
                        <p>Dashboard</p>
                    </div>

                </div>


                {/* ================= HEADING ================= */}

                <div className="text-center mb-5">

                    <h6 className="welcome">
                        WELCOME TO CAMPUS2INDUSTRY
                    </h6>

                    <h1 className="mainHeading">
                        Choose Your Role
                    </h1>

                    <div className="headingLine"></div>

                    <p className="subText">
                        Select the role that best describes you.
                        <br />
                        We'll personalize your experience accordingly.
                    </p>

                </div>


                {/* ================= ROLE CARDS ================= */}

                <Row className="g-4">


                    {/* ================= STUDENT ================= */}

                    <Col lg={4} md={6}>

                        <Card className="roleCard">

                            <Card.Body>

                                <div
                                    className="iconBox"
                                    style={{ background: "#5B4BFF" }}
                                >
                                    <FaUserGraduate />
                                </div>

                                <h4 className="text-center">
                                    Student
                                </h4>

                                <ul className="list">

                                    <li>
                                        <FaCheckCircle className="tick" />
                                        Find Projects
                                    </li>

                                    <li>
                                        <FaCheckCircle className="tick" />
                                        Learn Skills
                                    </li>

                                    <li>
                                        <FaCheckCircle className="tick" />
                                        Connect Mentors
                                    </li>

                                    <li>
                                        <FaCheckCircle className="tick" />
                                        Get Internship
                                    </li>

                                </ul>

                                <Button
                                    className="mt-3"
                                    style={{
                                        background: "#5B4BFF",
                                        border: "none"
                                    }}
                                    onClick={() =>
                                        updateRole(
                                            "student",
                                            "/student/profile"
                                        )
                                    }
                                >
                                    Continue
                                </Button>

                            </Card.Body>

                        </Card>

                    </Col>


                    {/* ================= MENTOR ================= */}

                    <Col lg={4} md={6}>

                        <Card className="roleCard">

                            <Card.Body>

                                <div
                                    className="iconBox"
                                    style={{ background: "#30C67C" }}
                                >
                                    <FaChalkboardTeacher />
                                </div>

                                <h4 className="text-center">
                                    Mentor
                                </h4>

                                <ul className="list">

                                    <li>
                                        <FaCheckCircle className="tick" />
                                        Guide Students
                                    </li>

                                    <li>
                                        <FaCheckCircle className="tick" />
                                        Review Projects
                                    </li>

                                    <li>
                                        <FaCheckCircle className="tick" />
                                        Share Knowledge
                                    </li>

                                    <li>
                                        <FaCheckCircle className="tick" />
                                        Build Community
                                    </li>

                                </ul>

                                <Button
                                    className="mt-3"
                                    style={{
                                        background: "#30C67C",
                                        border: "none"
                                    }}
                                    onClick={() =>
                                        updateRole(
                                            "mentor",
                                            "/mentor/profile"
                                        )
                                    }
                                >
                                    Continue
                                </Button>

                            </Card.Body>

                        </Card>

                    </Col>


                    {/* ================= COMPANY ================= */}

                    <Col lg={4} md={6}>

                        <Card className="roleCard">

                            <Card.Body>

                                <div
                                    className="iconBox"
                                    style={{ background: "#7B5CFF" }}
                                >
                                    <FaBuilding />
                                </div>

                                <h4 className="text-center">
                                    Client 
                                </h4>

                                <ul className="list">

                                    <li>
                                        <FaCheckCircle className="tick" />
                                        Hire Students
                                    </li>

                                    <li>
                                        <FaCheckCircle className="tick" />
                                        Post Projects
                                    </li>

                                    <li>
                                        <FaCheckCircle className="tick" />
                                        Track Applicants
                                    </li>

                                    <li>
                                        <FaCheckCircle className="tick" />
                                        Connect Colleges
                                    </li>

                                </ul>

                                <Button
                                    className="mt-3"
                                    style={{
                                        background: "#7B5CFF",
                                        border: "none"
                                    }}
                                    onClick={() =>
                                        updateRole(
                                            "client",
                                            "/client/profile"
                                        )
                                    }
                                >
                                    Continue
                                </Button>

                            </Card.Body>

                        </Card>

                    </Col>

                </Row>

            </Container>


            {/* ================= FOOTER ================= */}

            <footer className="footer">

                <Container>

                    <Row className="align-items-center">

                        <Col
                            md={6}
                            className="text-md-start text-center"
                        >
                            <p>
                                © 2026{" "}
                                <span>
                                    Campus2Industry
                                </span>
                                . All Rights Reserved.
                            </p>
                        </Col>

                        <Col
                            md={6}
                            className="text-md-end text-center mt-3 mt-md-0"
                        >
                            <a href="#">
                                Privacy Policy
                            </a>

                            <span className="mx-3">
                                |
                            </span>

                            <a href="#">
                                Terms & Conditions
                            </a>
                        </Col>

                    </Row>

                </Container>

            </footer>

        </>
    );
};

export default SelectionPage;