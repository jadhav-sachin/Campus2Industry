import React from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import {
    Container,
    Row,
    Col,
    Card,
    Button,
    Navbar,
} from "react-bootstrap";

import {
    FaUserGraduate,
    FaChalkboardTeacher,
    FaBuilding,
    FaUserShield,
    FaCheckCircle,
} from "react-icons/fa";

import logo from "../../assets/images/CommonImages/FinalLogo.png";
import "../../assets/css/SelectionPage.css";

const SelectionPage = () => {

    const navigate = useNavigate();

    const userEmail = localStorage.getItem("email");

    const updateRole = async (role, dashboard) => {
        try {
            await axios.put("http://localhost:8080/updateRole", {
                email: userEmail,
                role: role,
            });

            navigate(dashboard);
        } catch (error) {
            console.log(error);
            alert("Failed to update role");
        }
    };

    return (
        <>

            {/* Navbar */}

            <section id="Selection">
                <Navbar className="topbar">
                    <Container>
                        <Navbar.Brand>
                            <img src={logo} alt="Logo" className="logo" />
                        </Navbar.Brand>
                    </Container>
                </Navbar>

                {/* Progress Steps */}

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

                {/* Main Section */}

                <Container className="py-5">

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

                    <Row className="g-4">

                        {/* Student */}

                        <Col lg={3} md={6}>

                            <Card className="roleCard">

                                <Card.Body>

                                    <div
                                        className="iconBox"
                                        style={{ background: "#5B4BFF" }}
                                    >
                                        <FaUserGraduate />
                                    </div>

                                    <h4 className="text-center mt-3">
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
                                        className="w-100 mt-3"
                                        style={{
                                            background: "#5B4BFF",
                                            border: "none",
                                        }}
                                        onClick={() => updateRole("Student", "/student/dashboard")}
                                    >
                                        Continue
                                    </Button>

                                </Card.Body>

                            </Card>

                        </Col>

                        {/* Mentor */}

                        <Col lg={3} md={6}>

                            <Card className="roleCard">

                                <Card.Body>

                                    <div
                                        className="iconBox"
                                        style={{ background: "#30C67C" }}
                                    >
                                        <FaChalkboardTeacher />
                                    </div>

                                    <h4 className="text-center mt-3">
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
                                        className="w-100 mt-3"
                                        style={{
                                            background: "#30C67C",
                                            border: "none",
                                        }}
                                       onClick={() => updateRole("Mentor", "/mentor/dashboard")}
                                    >
                                        Continue
                                    </Button>

                                </Card.Body>

                            </Card>

                        </Col>

                        {/* Company */}

                        <Col lg={3} md={6}>

                            <Card className="roleCard">

                                <Card.Body>

                                    <div
                                        className="iconBox"
                                        style={{ background: "#7B5CFF" }}
                                    >
                                        <FaBuilding />
                                    </div>

                                    <h4 className="text-center mt-3">
                                        Company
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
                                        className="w-100 mt-3"
                                        style={{
                                            background: "#7B5CFF",
                                            border: "none",
                                        }}
                                        onClick={() => updateRole("Company", "/client/dashboard")}
                                    >
                                        Continue
                                    </Button>

                                </Card.Body>

                            </Card>

                        </Col>

                        {/* Administrator */}

                        <Col lg={3} md={6}>

                            <Card className="roleCard">

                                <Card.Body>

                                    <div
                                        className="iconBox"
                                        style={{ background: "#FF9F43" }}
                                    >
                                        <FaUserShield />
                                    </div>

                                    <h4 className="text-center mt-3">
                                        Administrator
                                    </h4>

                                    <ul className="list">

                                        <li>
                                            <FaCheckCircle className="tick" />
                                            Manage Users
                                        </li>

                                        <li>
                                            <FaCheckCircle className="tick" />
                                            Monitor Platform
                                        </li>

                                        <li>
                                            <FaCheckCircle className="tick" />
                                            Approve Projects
                                        </li>

                                        <li>
                                            <FaCheckCircle className="tick" />
                                            View Analytics
                                        </li>

                                    </ul>

                                    <Button
                                        className="w-100 mt-3"
                                        style={{
                                            background: "#FF9F43",
                                            border: "none",
                                        }}
                                        onClick={() => updateRole("Administrator", "/admin/dashboard")}
                                    >
                                        Continue
                                    </Button>

                                </Card.Body>

                            </Card>

                        </Col>

                    </Row>

                </Container>
            </section>

            <footer className="footer mt-5">

                <Container>

                    <Row className="align-items-center">

                        <Col md={6} className="text-md-start text-center">
                            <p className="mb-0">
                                © 2026 <span>Campus2Industry</span>. All Rights Reserved.
                            </p>
                        </Col>

                        <Col md={6} className="text-md-end text-center mt-3 mt-md-0">
                            <a href="#">Privacy Policy</a>
                            <span className="mx-3">|</span>
                            <a href="#">Terms & Conditions</a>
                        </Col>

                    </Row>

                </Container>

            </footer>

        </>
    );
};

export default SelectionPage;