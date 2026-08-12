import { Modal, Button, Alert } from "react-bootstrap";
import { useState } from "react";
import axios from "axios";

const DeleteProjectModal = ({
    show,
    onHide,
    project,
    onProjectDeleted,
}) => {

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");


    // ========================================
    // Delete Project
    // ========================================

    const handleDelete = async () => {

        if (!project?._id) {
            return;
        }

        try {

            setLoading(true);
            setError("");

            const token =
                localStorage.getItem("token");

            if (!token) {
                setError(
                    "Authentication token not found."
                );
                return;
            }

            await axios.delete(
                `http://localhost:8080/api/project/${project._id}`,
                {
                    headers: {
                        Authorization:
                            `Bearer ${token}`,
                    },
                }
            );

            onProjectDeleted?.(project._id);

            onHide?.();

        } catch (error) {

            console.error(
                "Delete project failed:",
                error
            );

            setError(
                error.response?.data?.message ||
                "Failed to delete project."
            );

        } finally {

            setLoading(false);

        }

    };


    // ========================================
    // Close
    // ========================================

    const handleClose = () => {

        if (loading) {
            return;
        }

        setError("");

        onHide?.();

    };


    if (!project) {
        return null;
    }


    return (

        <Modal
            show={show}
            onHide={handleClose}
            centered
        >

            <Modal.Header closeButton>

                <Modal.Title>
                    Delete Project
                </Modal.Title>

            </Modal.Header>


            <Modal.Body>

                {error && (
                    <Alert variant="danger">
                        {error}
                    </Alert>
                )}

                <p className="mb-2">
                    Are you sure you want to delete this
                    project?
                </p>

                <p className="fw-semibold mb-2">
                    {project.title}
                </p>

                <p className="text-muted mb-0">
                    This action cannot be undone.
                </p>

            </Modal.Body>


            <Modal.Footer>

                <Button
                    variant="outline-secondary"
                    onClick={handleClose}
                    disabled={loading}
                >
                    Cancel
                </Button>

                <Button
                    variant="danger"
                    onClick={handleDelete}
                    disabled={loading}
                >
                    {loading
                        ? "Deleting..."
                        : "Delete Project"
                    }
                </Button>

            </Modal.Footer>

        </Modal>

    );

};

export default DeleteProjectModal;