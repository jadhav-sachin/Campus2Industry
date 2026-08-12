import { useEffect, useMemo, useState } from "react";
import {
    Container,
    Row,
    Col,
    Card,
    Button,
    Form,
    Spinner,
    Alert,
    Badge,
    Modal,
} from "react-bootstrap";
import {
    BsArrowLeft,
    BsPersonCircle,
    BsSearch,
    BsBriefcase,
    BsGeoAlt,
} from "react-icons/bs";
import { useNavigate, useParams } from "react-router-dom";
import axios from "axios";

import "../../../assets/css/pages/Student/mentor/MentorFinder.css";


// =====================================================
// API
// =====================================================

const API_BASE_URL = "http://localhost:8080";


// =====================================================
// Component
// =====================================================

const MentorFinder = () => {

    const navigate = useNavigate();

    const { projectId } = useParams();


    // ========================================
    // State
    // ========================================

    const [mentors, setMentors] = useState([]);
    const [search, setSearch] = useState("");
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [selectedMentor, setSelectedMentor] = useState(null);
    const [showRequestModal, setShowRequestModal] = useState(false);
    const [requestLoading, setRequestLoading] = useState(false);
    const [requestError, setRequestError] = useState("");
    const [requestSuccess, setRequestSuccess] = useState("");


    // ========================================
    // Get Token
    // ========================================

    const getToken = () => {

        return localStorage.getItem("token");

    };


    // ========================================
    // Fetch Mentors
    // ========================================

    useEffect(() => {

        const fetchMentors = async () => {

            try {

                setLoading(true);

                setError("");


                const token = getToken();


                if (!token) {

                    setError(
                        "Please login to continue."
                    );

                    return;

                }


                const response = await axios.get(
                    `${API_BASE_URL}/api/mentor`,
                    {
                        headers: {
                            Authorization:
                                `Bearer ${token}`,
                        },
                    }
                );


                if (
                    response.data?.success
                ) {

                    setMentors(
                        response.data.data || []
                    );

                } else {

                    setMentors([]);

                }

            } catch (err) {

                console.error(
                    "Error fetching mentors:",
                    err
                );


                setError(
                    err.response?.data?.message ||
                    "Failed to load mentors."
                );

            } finally {

                setLoading(false);

            }

        };


        fetchMentors();

    }, []);


    // ========================================
    // Filter Mentors
    // ========================================

    const filteredMentors = useMemo(() => {

        const keyword =
            search.trim().toLowerCase();


        if (!keyword) {
            return mentors;
        }


        return mentors.filter((mentor) => {

            const user =
                mentor.user || {};


            const searchableText = [

                user.name,

                user.email,

                mentor.designation,

                mentor.specialization,

                mentor.bio,

                ...(mentor.skills || []),

                ...(mentor.expertise || []),

            ]
                .filter(Boolean)
                .join(" ")
                .toLowerCase();


            return searchableText.includes(
                keyword
            );

        });

    }, [mentors, search]);


    // ========================================
    // View Mentor Profile
    // ========================================

    const handleViewProfile = (mentor) => {

        const mentorId =
            mentor?.user?._id ||
            mentor?._id;


        if (!mentorId) {
            return;
        }


        navigate(
            `/student/mentors/${mentorId}`
        );

    };


    // ========================================
    // Request Mentor
    // ========================================

    const handleRequestMentor = (mentor) => {
        if (!mentor) {
            return;
        }
        setSelectedMentor(mentor);
        setShowRequestModal(true);

    };

    const handleCloseRequestModal = () => {
        setShowRequestModal(false);
        setSelectedMentor(null);

    };
    // ========================================
    // Send Mentor Request
    // ========================================

    const handleSendRequest = async () => {

        if (!selectedMentor?.user?._id) {

            setRequestError(
                "Unable to identify the selected mentor."
            );

            return;
        }


        if (!projectId) {

            setRequestError(
                "Unable to identify the project."
            );

            return;
        }


        try {

            setRequestLoading(true);

            setRequestError("");

            setRequestSuccess("");


            const token =
                getToken();


            if (!token) {

                setRequestError(
                    "Please login to continue."
                );

                return;
            }


            const response =
                await axios.post(

                    `${API_BASE_URL}/api/mentor-requests`,

                    {
                        projectId: projectId,

                        mentorId:
                            selectedMentor.user._id,
                    },

                    {
                        headers: {
                            Authorization:
                                `Bearer ${token}`,
                        },
                    }

                );


            if (
                response.data?.success
            ) {

                setRequestSuccess(
                    "Mentor request sent successfully."
                );


                setShowRequestModal(
                    false
                );


                setSelectedMentor(
                    null
                );

            }

        } catch (err) {

            console.error(
                "Error sending mentor request:",
                err
            );


            setRequestError(
                err.response?.data?.message ||
                "Failed to send mentor request."
            );

        } finally {

            setRequestLoading(
                false
            );

        }

    };


    // ========================================
    // Loading
    // ========================================

    if (loading) {

        return (

            <Container
                fluid
                className="
                    py-5
                    text-center
                "
            >

                <Spinner
                    animation="border"
                    variant="primary"
                />

                <p className="text-muted mt-3">
                    Finding available mentors...
                </p>

            </Container>

        );

    }


    // ========================================
    // Render
    // ========================================

    return (

        <div className="mentor-finder-page">

            <Container
                fluid
                className="px-4 py-4"
            >

                {/* ====================================
                    Header
                ==================================== */}

                <div className="mentor-finder-header">

                    <Button
                        variant="light"
                        className="
                            mentor-back-button
                            rounded-circle
                        "
                        onClick={() =>
                            navigate(-1)
                        }
                    >

                        <BsArrowLeft />

                    </Button>


                    <div>

                        <h2 className="mb-1 fw-bold">

                            Find a Mentor

                        </h2>

                        <p className="text-muted mb-0">

                            Choose a mentor who can
                            guide you through your project.

                        </p>

                    </div>

                </div>

                {/* ====================================
                        Request Success
                    ==================================== */}

                {requestSuccess && (
                    <Alert
                        variant="success"
                        className="mt-4"
                        dismissible
                        onClose={() =>
                            setRequestSuccess("")
                        }
                    >
                        {requestSuccess}
                    </Alert>
                )}


                {/* ====================================
                    Error
                ==================================== */}

                {error && (

                    <Alert
                        variant="danger"
                        className="mt-4"
                    >
                        {error}
                    </Alert>

                )}


                {/* ====================================
                    Search
                ==================================== */}

                <Card
                    className="
                        border-0
                        shadow-sm
                        rounded-4
                        mt-4
                    "
                >

                    <Card.Body>

                        <Form.Group>

                            <div className="mentor-search-wrapper">

                                <BsSearch
                                    className="
                                        mentor-search-icon
                                    "
                                />


                                <Form.Control
                                    type="text"
                                    placeholder="
                                        Search by name,
                                        skill, expertise
                                        or specialization...
                                    "
                                    value={search}
                                    onChange={(e) =>
                                        setSearch(
                                            e.target.value
                                        )
                                    }
                                    className="
                                        mentor-search-input
                                    "
                                />

                            </div>

                        </Form.Group>

                    </Card.Body>

                </Card>


                {/* ====================================
                    Result Header
                ==================================== */}

                <div
                    className="
                        d-flex
                        justify-content-between
                        align-items-center
                        mt-4
                        mb-3
                    "
                >

                    <div>

                        <h5 className="fw-bold mb-1">
                            Available Mentors
                        </h5>

                        <p className="text-muted small mb-0">

                            {filteredMentors.length}{" "}

                            {filteredMentors.length === 1
                                ? "mentor"
                                : "mentors"}{" "}
                            available

                        </p>

                    </div>

                </div>


                {/* ====================================
                    No Results
                ==================================== */}

                {filteredMentors.length === 0 ? (

                    <Card
                        className="
                            border-0
                            shadow-sm
                            rounded-4
                        "
                    >

                        <Card.Body
                            className="
                                text-center
                                py-5
                            "
                        >

                            <BsPersonCircle
                                size={42}
                                className="
                                    text-muted
                                    mb-3
                                "
                            />

                            <h5 className="fw-bold">

                                No mentors found

                            </h5>

                            <p className="text-muted mb-0">

                                Try a different name,
                                skill, or specialization.

                            </p>

                        </Card.Body>

                    </Card>

                ) : (

                    /* =================================
                       Mentor Cards
                    ================================= */

                    <Row className="g-4">

                        {filteredMentors.map(
                            (mentor) => {

                                const user =
                                    mentor.user || {};


                                const mentorName =
                                    user.name ||
                                    "Mentor";


                                const designation =
                                    mentor.designation ||
                                    "Mentor";


                                const skills =
                                    mentor.skills ||
                                    [];


                                const expertise =
                                    mentor.expertise ||
                                    [];


                                return (

                                    <Col
                                        key={
                                            mentor._id
                                        }
                                        xl={4}
                                        lg={6}
                                        md={6}
                                        xs={12}
                                    >

                                        <Card
                                            className="
                                                mentor-card
                                                h-100
                                                border-0
                                                shadow-sm
                                                rounded-4
                                            "
                                        >

                                            <Card.Body
                                                className="
                                                    d-flex
                                                    flex-column
                                                "
                                            >

                                                {/* =========================
                                                    Profile
                                                ========================= */}

                                                <div
                                                    className="
                                                        d-flex
                                                        align-items-center
                                                        gap-3
                                                        mb-3
                                                    "
                                                >

                                                    {mentor.profileImage ? (

                                                        <img
                                                            src={
                                                                mentor.profileImage
                                                            }
                                                            alt={
                                                                mentorName
                                                            }
                                                            className="
                                                                mentor-avatar
                                                            "
                                                        />

                                                    ) : (

                                                        <div
                                                            className="
                                                                mentor-avatar
                                                                mentor-avatar-placeholder
                                                            "
                                                        >

                                                            <BsPersonCircle
                                                                size={32}
                                                            />

                                                        </div>

                                                    )}


                                                    <div
                                                        className="
                                                            min-w-0
                                                        "
                                                    >

                                                        <h5
                                                            className="
                                                                fw-bold
                                                                mb-1
                                                            "
                                                        >
                                                            {
                                                                mentorName
                                                            }
                                                        </h5>

                                                        <p
                                                            className="
                                                                text-muted
                                                                mb-0
                                                            "
                                                        >
                                                            {
                                                                designation
                                                            }
                                                        </p>

                                                    </div>

                                                </div>


                                                {/* =========================
                                                    Specialization
                                                ========================= */}

                                                {mentor.specialization && (

                                                    <div
                                                        className="
                                                            mentor-info-row
                                                            mb-2
                                                        "
                                                    >

                                                        <BsBriefcase />

                                                        <span>
                                                            {
                                                                mentor.specialization
                                                            }
                                                        </span>

                                                    </div>

                                                )}


                                                {/* =========================
                                                    Location
                                                ========================= */}

                                                {mentor.location && (

                                                    <div
                                                        className="
                                                            mentor-info-row
                                                            mb-3
                                                        "
                                                    >

                                                        <BsGeoAlt />

                                                        <span>
                                                            {
                                                                mentor.location
                                                            }
                                                        </span>

                                                    </div>

                                                )}


                                                {/* =========================
                                                    Bio
                                                ========================= */}

                                                {mentor.bio && (

                                                    <p
                                                        className="
                                                            text-muted
                                                            small
                                                            mentor-bio
                                                            mb-3
                                                        "
                                                    >

                                                        {
                                                            mentor.bio
                                                        }

                                                    </p>

                                                )}


                                                {/* =========================
                                                    Skills
                                                ========================= */}

                                                <div
                                                    className="
                                                        d-flex
                                                        flex-wrap
                                                        gap-2
                                                        mb-4
                                                    "
                                                >

                                                    {[
                                                        ...skills,
                                                        ...expertise,
                                                    ]
                                                        .slice(0, 6)
                                                        .map(
                                                            (skill) => (

                                                                <Badge
                                                                    key={
                                                                        skill
                                                                    }
                                                                    bg="light"
                                                                    text="dark"
                                                                    className="
                                                                        mentor-skill
                                                                    "
                                                                >
                                                                    {
                                                                        skill
                                                                    }
                                                                </Badge>

                                                            )
                                                        )}

                                                </div>


                                                {/* =========================
                                                    Actions
                                                ========================= */}

                                                <div
                                                    className="
                                                        d-flex
                                                        gap-2
                                                        mt-auto
                                                    "
                                                >

                                                    <Button
                                                        variant="
                                                            outline-primary
                                                        "
                                                        className="
                                                            flex-grow-1
                                                        "
                                                        onClick={() =>
                                                            handleViewProfile(
                                                                mentor
                                                            )
                                                        }
                                                    >

                                                        View Profile

                                                    </Button>


                                                    <Button
                                                        variant="primary"
                                                        className="
                                                            flex-grow-1
                                                        "
                                                        onClick={() =>
                                                            handleRequestMentor(
                                                                mentor
                                                            )
                                                        }
                                                    >

                                                        Request Mentor

                                                    </Button>

                                                </div>

                                            </Card.Body>

                                        </Card>

                                    </Col>

                                );

                            }
                        )}

                    </Row>

                )}

            </Container>

            {/* ====================================
    Request Mentor Confirmation
==================================== */}

            <Modal
                show={showRequestModal}
                onHide={handleCloseRequestModal}
                centered
            >

                <Modal.Header closeButton>

                    <Modal.Title>
                        Request Mentor
                    </Modal.Title>

                </Modal.Header>


                <Modal.Body>
                    {requestError && (
                        <Alert
                            variant="danger"
                            className="mb-3"
                        >
                            {requestError}
                        </Alert>
                    )}

                    {selectedMentor && (

                        <>

                            <div
                                className="
                        d-flex
                        align-items-center
                        gap-3
                        mb-4
                    "
                            >

                                {selectedMentor.profileImage ? (

                                    <img
                                        src={
                                            selectedMentor.profileImage
                                        }
                                        alt={
                                            selectedMentor.user?.name ||
                                            "Mentor"
                                        }
                                        className="mentor-avatar"
                                    />

                                ) : (

                                    <div
                                        className="
                                mentor-avatar
                                mentor-avatar-placeholder
                            "
                                    >

                                        <BsPersonCircle
                                            size={32}
                                        />

                                    </div>

                                )}


                                <div>

                                    <h5 className="mb-1">

                                        {
                                            selectedMentor.user?.name ||
                                            "Mentor"
                                        }

                                    </h5>

                                    <p className="text-muted mb-0">

                                        {
                                            selectedMentor.designation ||
                                            "Mentor"
                                        }

                                    </p>

                                </div>

                            </div>


                            <p className="mb-2">

                                You are requesting this mentor
                                to guide you on your project.

                            </p>


                            <div
                                className="
                        bg-light
                        rounded-3
                        p-3
                    "
                            >

                                <small className="text-muted">
                                    Project
                                </small>

                                <div className="fw-semibold">

                                    Project #{projectId}

                                </div>

                            </div>


                            <p className="text-muted small mt-3 mb-0">

                                The mentor will receive your request
                                and can accept or reject it.

                            </p>

                        </>

                    )}

                </Modal.Body>


                <Modal.Footer>

                    <Button
                        variant="outline-secondary"
                        onClick={
                            handleCloseRequestModal
                        }
                    >
                        Cancel
                    </Button>


                    <Button
                        variant="primary"
                        onClick={handleSendRequest}
                        disabled={requestLoading}
                    >
                        {requestLoading ? (
                            <>
                                <Spinner
                                    animation="border"
                                    size="sm"
                                    className="me-2"
                                />

                                Sending...
                            </>
                        ) : (
                            "Send Request"
                        )}
                    </Button>

                </Modal.Footer>

            </Modal>

        </div>

    );

};


export default MentorFinder;