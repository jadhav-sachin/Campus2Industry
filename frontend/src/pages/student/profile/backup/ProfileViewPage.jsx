import React, { useEffect, useState } from "react";
import {
    Container,
    Spinner,
    Alert,
} from "react-bootstrap";
import {
    useNavigate,
    useParams,
} from "react-router-dom";
import axios from "axios";

import StudentProfileView from "./ProfileView";


const StudentProfileViewPage = () => {

    const navigate = useNavigate();

    const { id } = useParams();


    // ========================================
    // State
    // ========================================

    const [profile, setProfile] =
        useState(null);

    const [loading, setLoading] =
        useState(true);

    const [error, setError] =
        useState("");


    // ========================================
    // Fetch Student Profile
    // ========================================

    useEffect(() => {

        const fetchStudentProfile =
            async () => {

                try {

                    setLoading(true);
                    setError("");


                    const token =
                        localStorage.getItem(
                            "token"
                        );


                    if (!token) {

                        setError(
                            "You are not authenticated."
                        );

                        return;
                    }


                    const response =
                        await axios.get(
                            `http://localhost:8080/api/student/profile/${id}`,
                            {
                                headers: {
                                    Authorization:
                                        `Bearer ${token}`,
                                },
                            }
                        );


                    setProfile(
                        response.data?.data ||
                        null
                    );

                } catch (error) {

                    console.error(
                        "Failed to fetch student profile:",
                        error
                    );

                    setError(
                        error.response?.data?.message ||
                        "Failed to load student profile."
                    );

                } finally {

                    setLoading(false);

                }

            };


        if (id) {
            fetchStudentProfile();
        }

    }, [id]);


    // ========================================
    // Loading
    // ========================================

    if (loading) {

        return (
            <Container className="
                py-5
                text-center
            ">

                <Spinner animation="border" />

                <p className="
                    text-muted
                    mt-3
                ">
                    Loading student profile...
                </p>

            </Container>
        );

    }


    // ========================================
    // Error
    // ========================================

    if (error) {

        return (
            <Container className="py-5">

                <Alert variant="danger">
                    {error}
                </Alert>

            </Container>
        );

    }


    // ========================================
    // Profile Not Found
    // ========================================

    if (!profile) {

        return (
            <Container className="py-5">

                <Alert variant="warning">

                    Student profile not found.

                </Alert>

            </Container>
        );

    }


    // ========================================
    // Render
    // ========================================

    return (

        <Container fluid className="py-4">

            <StudentProfileView
                profile={profile}
                mode="view"
            />

        </Container>

    );

};


export default StudentProfileViewPage;