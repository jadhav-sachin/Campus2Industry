import React from "react";
import maillogo from "../../../assets/Images/Home/maillogo.jpeg"
import { Container, Row, Col, Card, Form, Button } from "react-bootstrap";
import { useState } from "react";

import {
    FaGraduationCap,
    FaBriefcase,
    FaUserGraduate,
    FaUserTie,
    FaUniversity,
    FaChartBar,
    FaAward,
    FaHandshake,
    FaFolder,
    FaRocket,
    FaUserFriends,
    FaBullseye,
    FaFileAlt,
    FaSearch,
    FaBell,
    FaComments,
    FaCheckCircle,
} from "react-icons/fa";

import "../../../assets/CSS/Public/Home/Platform.css";
import axios from "axios";

const platformCards = [
    {
        title: "Students",
        icon: <FaGraduationCap />,
        color: "#7c4dff",
        desc: "Learn, build skills, and kickstart your career.",
        items: [
            "Find internships",
            "Work on real projects",
            "Learn industry skills",
            "Get mentor guidance",
        ],
    },
    {
        title: "Companies",
        icon: <FaBriefcase />,
        color: "#4f9df8",
        desc: "Find talent, collaborate, and build the future.",
        items: [
            "Find talented students",
            "Post projects & jobs",
            "Manage applications",
            "Hire the right talent",
        ],
    },
    {
        title: "Mentors",
        icon: <FaUserTie />,
        color: "#ff9800",
        desc: "Share your knowledge and shape careers.",
        items: [
            "Guide students",
            "Review projects",
            "Share knowledge",
            "Conduct sessions",
        ],
    },
    {
        title: "Colleges",
        icon: <FaUniversity />,
        color: "#00c853",
        desc: "Empower students and strengthen industry ties.",
        items: [
            "Track student progress",
            "Improve placements",
            "Connect with industry",
            "Analytics & reports",
        ],
    },
];

const featureCards = [
    {
        icon: <FaChartBar />,
        title: "Smart Dashboard",
        desc: "Personalized dashboard for every user.",
        color: "#8e5bff",
    },
    {
        icon: <FaAward />,
        title: "Certificates",
        desc: "Earn certificates and showcase achievements.",
        color: "#b76dff",
    },
    {
        icon: <FaFolder />,
        title: "Project Collaboration",
        desc: "Create, join and manage real-world projects.",
        color: "#ffb74d",
    },
    {
        icon: <FaUserFriends />,
        title: "Mentor Guidance",
        desc: "Book 1-on-1 sessions with industry experts.",
        color: "#ff8a65",
    },
    {
        icon: <FaBullseye />,
        title: "Skill Tracking",
        desc: "Track and showcase your skills.",
        color: "#64b5f6",
    },
    {
        icon: <FaFileAlt />,
        title: "Resume Builder",
        desc: "Create ATS-friendly resumes easily.",
        color: "#9575cd",
    },
    {
        icon: <FaBell />,
        title: "Notifications",
        desc: "Get real-time alerts and important updates.",
        color: "#ff80ab",
    },
    {
        icon: <FaComments />,
        title: "Chat System",
        desc: "Communicate with mentors, students & companies.",
        color: "#66bb6a",
    },
];


// ----------------------

const steps = [
    { num: '01', title: 'Register', desc: 'Create your account in a few minutes.', emoji: '📝' },
    { num: '02', title: 'Complete Profile', desc: 'Add your skills, education and experience.', emoji: '👤' },
    { num: '03', title: 'Explore Opportunities', desc: 'Discover projects, mentors and internships.', emoji: '🔍' },
    { num: '04', title: 'Collaborate & Learn', desc: 'Work, learn and get guided by experts.', emoji: '🤝' },
    { num: '05', title: 'Achieve Goals', desc: 'Build your career and get recognized.', emoji: '🏆' }
];


const contactDetails = [
    { title: 'Email Us', text: 'support@campus2industry.com',type:"email", emoji: '✉️' },
    { title: 'Call Us', text: '+91 98765 43210',type:"phone", emoji: '📞' },
    { title: 'Address', text: '123 Innovation Hub, Tech Park, Bangalore, India - 560037',type:"text", emoji: '📍' },
    { title: 'Working Hours', text: 'Mon - Fri : 9:00 AM - 6:00 PM',type:"text", emoji: '🕒' }
];



export default function PlatformSection() {

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [mobileNo, setMobileNo] = useState("");
    const [subject, setSubject] = useState("");
    const [message, setMessage] = useState("");
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();

        const newData = {
            name,
            email,
            mobileNo,
            subject,
            message,
        };

        setLoading(true);

        try {
            const response = await axios.post(
                "http://localhost:8080/api/contact/addContact",
                newData
            );

            console.log("Contact Response:", response.data);

            if (response.status === 201) {
                alert("Contact request sent successfully!");

                setName("");
                setEmail("");
                setMobileNo("");
                setSubject("");
                setMessage("");
            }
        } catch (error) {
            console.error("Contact Form Error:", error);

            if (error.response) {
                console.error("Server Error:", error.response.data);
            }

            alert("Failed to send contact request.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <>
            <Container fluid className="px-5">
                <Container fluid className="px-5">

                    <div className="section-title">
                        <h2>
                            A Platform for <span>Everyone</span>
                        </h2>
                        <div className="underline"></div>
                    </div>

                    <Row className="g-4">
                        {platformCards.map((card, index) => (
                            <Col lg={3} md={6} key={index}>
                                <Card
                                    className="platform-card h-100"
                                    style={{ borderBottom: `6px solid ${card.color}` }}
                                >
                                    <Card.Body>
                                        <div className="top-box">
                                            <div
                                                className="icon-circle"
                                                style={{
                                                    background: `${card.color}20`,
                                                    color: card.color,
                                                }}
                                            >
                                                {card.icon}
                                            </div>

                                            <div>
                                                <h4>{card.title}</h4>
                                                <p>{card.desc}</p>
                                            </div>
                                        </div>

                                        <hr />

                                        <ul>
                                            {card.items.map((item, i) => (
                                                <li key={i}>
                                                    <FaCheckCircle className="check" />
                                                    {item}
                                                </li>
                                            ))}
                                        </ul>
                                    </Card.Body>
                                </Card>
                            </Col>
                        ))}
                    </Row>
                </Container>
                <section id="Features" className="features-section">
                    <Container fluid className="px-5">
                        <div className="feature-title ">
                            <span>FEATURES</span>
                            <h2>
                                Powerful Features to <span className="Accelerate">Accelerate</span> Your Growth
                            </h2>
                        </div>

                        <Row className="g-4 mt-1">
                            {featureCards.map((feature, index) => (
                                <Col lg={3} md={6} key={index}>
                                    <Card className="feature-card h-100">
                                        <Card.Body>
                                            <div
                                                className="feature-icon"
                                                style={{
                                                    background: `${feature.color}20`,
                                                    color: feature.color,

                                                }}
                                            >
                                                {feature.icon}
                                            </div>

                                            <div>
                                                <h5>{feature.title}</h5>
                                                <p style={{ fontSize: "12px" }}>{feature.desc}</p>
                                            </div>
                                        </Card.Body>
                                    </Card>
                                </Col>
                            ))}
                        </Row>
                    </Container>
                </section>



                <Container fluid className="px-5">
                    <Container fluid className="px-5" style={{ backgroundColor: '#fcfbfe', minHeight: '100vh', fontFamily: 'sans-serif' }}>

                        {/* ==================== SECTION 1: HOW IT WORKS ==================== */}
                        <section id="HowItWorks" className="how-it-works-section">
                            <Container fluid className="px-5">

                                <div className="text-center mb-5">
                                    <span className="section-tag">How It Works</span>

                                    <h2 className="section-heading">
                                        Simple Steps to <span>Get Started</span>
                                    </h2>

                                    <p className="section-desc">
                                        Join our platform in a few easy steps and start your journey towards
                                        growth and success.
                                    </p>
                                </div>

                                <Row className="justify-content-center">

                                    {[
                                        {
                                            icon: <FaUserGraduate />,
                                            title: "Create Profile",
                                            desc: "Sign up and complete your profile."
                                        },
                                        {
                                            icon: <FaSearch />,
                                            title: "Explore Opportunities",
                                            desc: "Browse mentors, projects and companies."
                                        },
                                        {
                                            icon: <FaHandshake />,
                                            title: "Connect",
                                            desc: "Collaborate with mentors and industry experts."
                                        },
                                        {
                                            icon: <FaRocket />,
                                            title: "Grow Career",
                                            desc: "Build skills and achieve your goals."
                                        }
                                    ].map((item, index) => (

                                        <Col lg={3} md={6} className="process-step text-center" key={index}>

                                            <div className="process-circle">

                                                <div className="step-count">
                                                    {index + 1}
                                                </div>

                                                <div className="process-icon">
                                                    {item.icon}
                                                </div>

                                            </div>

                                            <h5>{item.title}</h5>

                                            <p>{item.desc}</p>

                                        </Col>

                                    ))}

                                </Row>

                            </Container>
                        </section>

                        {/* ==================== SECTION 2: CONTACT US ==================== */}
                        <section id="ContactUs">
                            <Container as="section" fluid className="px-5 mt-0">
                                <Row className="align-items-center g-5">

                                    {/* Left Column: Contact Text & Details List */}
                                    {/* Added a light purple background wrapper, rounding, and inner padding to match the design */}
                                    <Col xs={12} lg={5} className="p-4 p-md-5 rounded-4" style={{ backgroundColor: '#f4f0ff' }}>
                                        <header className="mb-4">
                                            <span className="text-uppercase fw-bold small tracking-wider" style={{ color: '#4a154b', letterSpacing: '1px' }}>
                                                Contact Us
                                            </span>
                                            <h2 className="fw-bold mt-2 mb-2" style={{ fontSize: '2.5rem', lineHeight: '1.2', color: '#1a1a1a' }}>
                                                We'd Love to <br />
                                                <span style={{ color: '#4d2cdb' }}>Hear From You!</span>
                                            </h2>
                                            {/* Horizontal blue underline divider beneath the header title */}
                                            <div className="mb-4" style={{ width: '45px', height: '3px', backgroundColor: '#4d2cdb', borderRadius: '2px' }}></div>
                                            <p className="text-muted mb-0 small" style={{ fontSize: '0.95rem' }}>
                                                Have questions or suggestions?<br />Our team is here to help you.
                                            </p>
                                        </header>

                                        {/* List Wrapper: Transparent layout with precise padding adjustments */}
                                        <div className="d-flex flex-column gap-4 mt-4">
                                            {contactDetails.map((detail, index) => (
                                                <div key={index} className="d-flex align-items-center gap-3">
                                                    {/* Box Icon Graphic Node */}
                                                    <div
                                                        className="d-flex align-items-center justify-content-center rounded-3 bg-white"
                                                        style={{
                                                            width: '42px',
                                                            height: '42px',
                                                            minWidth: '42px',
                                                            color: '#4d2cdb',
                                                            boxShadow: '0 2px 6px rgba(77, 44, 219, 0.08)'
                                                        }}
                                                    >
                                                        {/* Pro-Tip: Replace detail.emoji with dynamic SVG components like Lucide-React or Bootstrap-Icons */}
                                                        <span style={{ fontSize: '1.1rem' }} aria-hidden="true">
                                                            {detail.emoji}
                                                        </span>
                                                    </div>

                                                    {/* Text Group Block Node */}
                                                    <div className="flex-grow-1">
                                                        <h3 className="h6 fw-bold mb-0 text-dark small" style={{ fontSize: '0.9rem' }}>
                                                            {detail.title}
                                                        </h3>
                                                        <small
                                                            className="text-muted d-block mt-1 container-links"
                                                            style={{
                                                                wordBreak: "break-word",
                                                                fontSize: "0.82rem"
                                                            }}
                                                        >
                                                            {detail.type === "email" ? (
                                                                <a href={`mailto:${detail.text}`}>
                                                                    {detail.text}
                                                                </a>
                                                            ) : detail.type === "phone" ? (
                                                                <a href={`tel:${detail.text}`}>
                                                                    {detail.text}
                                                                </a>
                                                            ) : (
                                                                detail.text
                                                            )}
                                                        </small>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    </Col>

                                    {/* Right Column: Visual Graphic Wrapper Box */}
                                    {/* Right Column: Contact Form */}
                                    <Col xs={12} lg={7}>
                                        <div
                                            className="p-4 p-md-5 rounded-4 shadow-sm bg-white"
                                            style={{ minHeight: "100%" }}
                                        >
                                            <h3 className="fw-bold mb-4" style={{ color: "#4d2cdb" }}>
                                                Send us a Message
                                            </h3>

                                            <Form onSubmit={handleSubmit}>
                                                <Row>
                                                    <Col md={6} className="mb-3">
                                                        <Form.Label>Full Name</Form.Label>
                                                        <Form.Control
                                                            type="text"
                                                            value={name}
                                                            onChange={(e) => setName(e.target.value)}
                                                            placeholder="Enter your name"
                                                        />
                                                    </Col>

                                                    <Col md={6} className="mb-3">
                                                        <Form.Label>Email</Form.Label>
                                                        <Form.Control
                                                            type="email"
                                                            value={email}
                                                            onChange={(e) => setEmail(e.target.value)}
                                                            placeholder="Enter your email"
                                                        />
                                                    </Col>
                                                </Row>

                                                <Row>
                                                    <Col md={6} className="mb-3">
                                                        <Form.Label>Phone Number</Form.Label>
                                                        <Form.Control
                                                            type="text"
                                                            value={mobileNo}
                                                            onChange={(e) => setMobileNo(e.target.value)}
                                                            placeholder="Enter your phone number"
                                                        />
                                                    </Col>

                                                    <Col md={6} className="mb-3">
                                                        <Form.Label>Subject</Form.Label>
                                                        <Form.Control
                                                            type="text"
                                                            value={subject}
                                                            onChange={(e) => setSubject(e.target.value)}
                                                            placeholder="Subject"
                                                        />
                                                    </Col>
                                                </Row>

                                                <Form.Group className="mb-4">
                                                    <Form.Label>Message</Form.Label>
                                                    <Form.Control
                                                        as="textarea"
                                                        value={message}
                                                        onChange={(e) => setMessage(e.target.value)}
                                                        rows={6}
                                                        placeholder="Write your message..."
                                                    />
                                                </Form.Group>
                                                <div className="d-flex justify-content-center mt-3">
                                                    <Button
                                                        type="submit"
                                                        className="center py-2 fw-semibold"
                                                        style={{
                                                            background: "linear-gradient(90deg,#5A31FF,#7B61FF)",
                                                            border: "none",
                                                            borderRadius: "10px",
                                                        }}
                                                    >
                                                        {loading ? "Sending..." : "Send Message"}
                                                    </Button>
                                                </div>
                                            </Form>
                                        </div>
                                    </Col>
                                </Row>
                            </Container>
                        </section>


                    </Container>
                </Container>
            </Container>

        </>


    );
}