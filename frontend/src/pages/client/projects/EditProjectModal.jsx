import { useEffect, useState } from "react";
import {
    Modal,
    Button,
    Form,
    Row,
    Col,
    Alert,
    Badge,
} from "react-bootstrap";
import axios from "axios";


const EditProjectModal = ({
    show,
    onHide,
    project,
    onProjectUpdated,
}) => {

    // ========================================
    // Form State
    // ========================================

    const [formData, setFormData] = useState({
        title: "",
        description: "",
        duration: "",
        teamSize: 1,
    });

    const [skillInput, setSkillInput] = useState("");

    const [requiredSkills, setRequiredSkills] = useState([]);


    // ========================================
    // UI State
    // ========================================

    const [loading, setLoading] = useState(false);

    const [error, setError] = useState("");


    // ========================================
    // Load Project Into Form
    // ========================================

    useEffect(() => {

        if (!project) {
            return;
        }

        setFormData({
            title: project.title || "",
            description: project.description || "",
            duration: project.duration || "",
            teamSize: project.teamSize || 1,
        });

        setRequiredSkills(
            project.requiredSkills || []
        );

        setSkillInput("");

        setError("");

    }, [project]);


    // ========================================
    // Handle Input
    // ========================================

    const handleChange = (e) => {

        const { name, value } = e.target;

        setFormData((previous) => ({
            ...previous,
            [name]: value,
        }));

    };


    // ========================================
    // Add Skill
    // ========================================

    const handleAddSkill = () => {

        const skill = skillInput.trim();

        if (!skill) {
            return;
        }


        const alreadyExists =
            requiredSkills.some(
                (item) =>
                    item.toLowerCase() ===
                    skill.toLowerCase()
            );


        if (alreadyExists) {

            setSkillInput("");

            return;
        }


        setRequiredSkills((previous) => [
            ...previous,
            skill,
        ]);

        setSkillInput("");

    };


    // ========================================
    // Remove Skill
    // ========================================

    const handleRemoveSkill = (skillToRemove) => {

        setRequiredSkills((previous) =>
            previous.filter(
                (skill) =>
                    skill !== skillToRemove
            )
        );

    };


    // ========================================
    // Skill Enter Key
    // ========================================

    const handleSkillKeyDown = (e) => {

        if (e.key === "Enter") {

            e.preventDefault();

            handleAddSkill();

        }

    };


    // ========================================
    // Validation
    // ========================================

    const validateForm = () => {

        if (!formData.title.trim()) {

            return "Project title is required.";

        }


        if (formData.title.trim().length < 5) {

            return "Project title must be at least 5 characters.";

        }


        if (!formData.description.trim()) {

            return "Project description is required.";

        }


        if (
            formData.description.trim().length < 20
        ) {

            return "Project description must be at least 20 characters.";

        }


        if (requiredSkills.length === 0) {

            return "Please add at least one required skill.";

        }


        if (!formData.duration) {

            return "Please select a project duration.";

        }


        if (
            !formData.teamSize ||
            Number(formData.teamSize) < 1
        ) {

            return "Team size must be at least 1.";

        }


        return null;

    };


    // ========================================
    // Update Project
    // ========================================

    const handleSubmit = async (e) => {

        e.preventDefault();

        setError("");


        // --------------------------------
        // Validate
        // --------------------------------

        const validationError =
            validateForm();


        if (validationError) {

            setError(validationError);

            return;

        }


        // --------------------------------
        // Project Check
        // --------------------------------

        if (!project?._id) {

            setError(
                "Project information is missing."
            );

            return;

        }


        try {

            setLoading(true);


            const token =
                localStorage.getItem("token");


            if (!token) {

                setError(
                    "Authentication token not found."
                );

                return;

            }


            // --------------------------------
            // Request
            // --------------------------------

            const response = await axios.put(
                `http://localhost:8080/api/project/${project._id}`,
                {
                    title:
                        formData.title.trim(),

                    description:
                        formData.description.trim(),

                    requiredSkills,

                    duration:
                        formData.duration,

                    teamSize:
                        Number(formData.teamSize),
                },
                {
                    headers: {
                        Authorization:
                            `Bearer ${token}`,
                    },
                }
            );


            // --------------------------------
            // Success
            // --------------------------------

            if (response.data.success) {

                onProjectUpdated?.(
                    response.data.data
                );

                onHide?.();

            }

        } catch (error) {

            console.error(
                "Update project failed:",
                error
            );


            setError(
                error.response?.data?.message ||
                "Failed to update project."
            );

        } finally {

            setLoading(false);

        }

    };


    // ========================================
    // Close Modal
    // ========================================

    const handleClose = () => {

        if (loading) {
            return;
        }

        setError("");

        setSkillInput("");

        onHide?.();

    };


    // ========================================
    // No Project
    // ========================================

    if (!project) {
        return null;
    }


    return (

        <Modal
            show={show}
            onHide={handleClose}
            centered
            size="lg"
            backdrop="static"
        >

            <Modal.Header closeButton>

                <Modal.Title>
                    Edit Project
                </Modal.Title>

            </Modal.Header>


            <Form onSubmit={handleSubmit}>

                <Modal.Body>

                    {/* ========================================
                        Error
                    ======================================== */}

                    {error && (

                        <Alert
                            variant="danger"
                            dismissible
                            onClose={() =>
                                setError("")
                            }
                        >
                            {error}
                        </Alert>

                    )}


                    {/* ========================================
                        Project Title
                    ======================================== */}

                    <Form.Group className="mb-4">

                        <Form.Label>
                            Project Title
                        </Form.Label>

                        <Form.Control
                            type="text"
                            name="title"
                            placeholder="Enter project title"
                            value={formData.title}
                            onChange={handleChange}
                            maxLength={100}
                            disabled={loading}
                        />

                        <Form.Text className="text-muted">
                            Give your project a clear and
                            descriptive title.
                        </Form.Text>

                    </Form.Group>


                    {/* ========================================
                        Description
                    ======================================== */}

                    <Form.Group className="mb-4">

                        <Form.Label>
                            Project Description
                        </Form.Label>

                        <Form.Control
                            as="textarea"
                            rows={5}
                            name="description"
                            placeholder="Describe the project, goals, and what students will work on..."
                            value={formData.description}
                            onChange={handleChange}
                            disabled={loading}
                        />

                        <Form.Text className="text-muted">
                            Minimum 20 characters.
                        </Form.Text>

                    </Form.Group>


                    {/* ========================================
                        Required Skills
                    ======================================== */}

                    <Form.Group className="mb-4">

                        <Form.Label>
                            Required Skills
                        </Form.Label>


                        <div className="d-flex gap-2">

                            <Form.Control
                                type="text"
                                placeholder="e.g. React"
                                value={skillInput}
                                onChange={(e) =>
                                    setSkillInput(
                                        e.target.value
                                    )
                                }
                                onKeyDown={
                                    handleSkillKeyDown
                                }
                                disabled={loading}
                            />


                            <Button
                                type="button"
                                variant="outline-primary"
                                onClick={handleAddSkill}
                                disabled={
                                    loading ||
                                    !skillInput.trim()
                                }
                            >
                                Add
                            </Button>

                        </div>


                        {/* Skills */}

                        {requiredSkills.length > 0 && (

                            <div className="d-flex flex-wrap gap-2 mt-3">

                                {requiredSkills.map(
                                    (skill) => (

                                        <Badge
                                            bg="primary"
                                            className="px-3 py-2"
                                            key={skill}
                                        >

                                            {skill}


                                            <button
                                                type="button"
                                                className="btn-close btn-close-white ms-2"
                                                style={{
                                                    fontSize:
                                                        "0.55rem",
                                                }}
                                                aria-label={
                                                    `Remove ${skill}`
                                                }
                                                onClick={() =>
                                                    handleRemoveSkill(
                                                        skill
                                                    )
                                                }
                                                disabled={
                                                    loading
                                                }
                                            />

                                        </Badge>

                                    )
                                )}

                            </div>

                        )}

                    </Form.Group>


                    {/* ========================================
                        Duration + Team Size
                    ======================================== */}

                    <Row>

                        {/* Duration */}

                        <Col md={6}>

                            <Form.Group className="mb-4">

                                <Form.Label>
                                    Duration
                                </Form.Label>

                                <Form.Select
                                    name="duration"
                                    value={
                                        formData.duration
                                    }
                                    onChange={
                                        handleChange
                                    }
                                    disabled={loading}
                                >

                                    <option value="">
                                        Select duration
                                    </option>

                                    <option value="1 Month">
                                        1 Month
                                    </option>

                                    <option value="3 Months">
                                        3 Months
                                    </option>

                                    <option value="6 Months">
                                        6 Months
                                    </option>

                                </Form.Select>

                            </Form.Group>

                        </Col>


                        {/* Team Size */}

                        <Col md={6}>

                            <Form.Group className="mb-4">

                                <Form.Label>
                                    Team Size
                                </Form.Label>

                                <Form.Control
                                    type="number"
                                    name="teamSize"
                                    min="1"
                                    value={
                                        formData.teamSize
                                    }
                                    onChange={
                                        handleChange
                                    }
                                    disabled={loading}
                                />

                                <Form.Text className="text-muted">
                                    Number of students required.
                                </Form.Text>

                            </Form.Group>

                        </Col>

                    </Row>

                </Modal.Body>


                {/* ========================================
                    Footer
                ======================================== */}

                <Modal.Footer>

                    <Button
                        variant="outline-secondary"
                        onClick={handleClose}
                        disabled={loading}
                    >
                        Cancel
                    </Button>


                    <Button
                        variant="primary"
                        type="submit"
                        disabled={loading}
                    >

                        {loading
                            ? "Saving..."
                            : "Save Changes"
                        }

                    </Button>

                </Modal.Footer>

            </Form>

        </Modal>

    );
};


export default EditProjectModal;