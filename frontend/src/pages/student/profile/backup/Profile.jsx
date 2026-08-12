import React, { useEffect, useState } from "react";
import { Spinner, Alert } from "react-bootstrap";
import axios from "axios";

import StudentProfileView from "./ProfileView";

const Profile = () => {

    const [profile, setProfile] = useState(null);

    const [loading, setLoading] =
        useState(true);

    const [error, setError] =
        useState("");

    const [activeProjects, setActiveProjects] =
        useState(0);

    const [completedProjects, setCompletedProjects] =
        useState(0);


    useEffect(() => {

        const fetchProfileData = async () => {

            try {

                setLoading(true);
                setError("");

                const token =
                    localStorage.getItem("token");

                if (!token) {
                    setError(
                        "You are not authenticated."
                    );
                    return;
                }

                const config = {
                    headers: {
                        Authorization:
                            `Bearer ${token}`,
                    },
                };

                const [
                    profileResponse,
                    activeResponse,
                    completedResponse,
                ] = await Promise.all([

                    axios.get(
                        "http://localhost:8080/api/student/profile",
                        config
                    ),

                    axios.get(
                        "http://localhost:8080/api/project/student?status=Active",
                        config
                    ),

                    axios.get(
                        "http://localhost:8080/api/project/student?status=Completed",
                        config
                    ),

                ]);

                setProfile(
                    profileResponse.data.data
                );

                setActiveProjects(
                    activeResponse.data.count ??
                    activeResponse.data.data?.length ??
                    0
                );

                setCompletedProjects(
                    completedResponse.data.count ??
                    completedResponse.data.data?.length ??
                    0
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

        fetchProfileData();

    }, []);


    if (loading) {

        return (
            <div className="text-center py-5">

                <Spinner animation="border" />

            </div>
        );

    }


    if (error) {

        return (
            <Alert variant="danger">
                {error}
            </Alert>
        );

    }


    if (!profile) {

        return (
            <Alert variant="warning">
                Student profile not found.
            </Alert>
        );

    }


    return (
        <StudentProfileView
            profile={profile}
            activeProjects={activeProjects}
            completedProjects={completedProjects}
            mode="edit"
            onProfileUpdated={setProfile}
        />
    );

};

export default Profile;