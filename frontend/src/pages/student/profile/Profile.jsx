import React, {
    useEffect,
    useState,
} from "react";

import {
    Spinner,
    Alert,
} from "react-bootstrap";

import axios from "axios";

import {
    useParams,
} from "react-router-dom";

import StudentProfileView from "./ProfileView";


const API_URL =
    "http://localhost:8080/api";


const Profile = () => {

    const { id } = useParams();

    const isOwner = !id;


    const [profile, setProfile] =
        useState(null);

    const [loading, setLoading] =
        useState(true);

    const [error, setError] =
        useState("");

    const [
        activeProjects,
        setActiveProjects,
    ] = useState(0);

    const [
        completedProjects,
        setCompletedProjects,
    ] = useState(0);


    useEffect(() => {

        const fetchProfileData =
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


                    const config = {
                        headers: {
                            Authorization:
                                `Bearer ${token}`,
                        },
                    };


                    /* =====================================
                       READ-ONLY PROFILE
                    ===================================== */

                    if (!isOwner) {

                        const response =
                            await axios.get(
                                `${API_URL}/student/profile/${id}`,
                                config
                            );


                        setProfile(
                            response.data?.data ||
                            null
                        );


                        /*
                         * Project counts are not fetched
                         * from the student-only APIs here.
                         *
                         * FeaturedProjects already fetches
                         * the selected student's completed
                         * projects using the profile user ID.
                         */

                        setActiveProjects(0);

                        setCompletedProjects(0);

                        return;
                    }


                    /* =====================================
                       OWNER PROFILE
                    ===================================== */

                    const [
                        profileResponse,
                        activeResponse,
                        completedResponse,
                    ] = await Promise.all([

                        axios.get(
                            `${API_URL}/student/profile`,
                            config
                        ),

                        axios.get(
                            `${API_URL}/project/student?status=Active`,
                            config
                        ),

                        axios.get(
                            `${API_URL}/project/student?status=Completed`,
                            config
                        ),

                    ]);


                    setProfile(
                        profileResponse
                            .data
                            ?.data || null
                    );


                    setActiveProjects(
                        activeResponse
                            .data
                            ?.count ??
                        activeResponse
                            .data
                            ?.data
                            ?.length ??
                        0
                    );


                    setCompletedProjects(
                        completedResponse
                            .data
                            ?.count ??
                        completedResponse
                            .data
                            ?.data
                            ?.length ??
                        0
                    );

                } catch (error) {

                    console.error(
                        "Failed to load student profile:",
                        error
                    );


                    setError(
                        error.response
                            ?.data
                            ?.message ||
                        "Failed to load student profile."
                    );

                } finally {

                    setLoading(false);

                }

            };


        fetchProfileData();

    }, [id, isOwner]);


    /* =====================================
       LOADING
    ===================================== */

    if (loading) {

        return (
            <div className="student-profile-loading">

                <Spinner
                    animation="border"
                />

                <p>
                    Loading profile...
                </p>

            </div>
        );

    }


    /* =====================================
       ERROR
    ===================================== */

    if (error) {

        return (
            <div className="student-profile-message">

                <Alert variant="danger">
                    {error}
                </Alert>

            </div>
        );

    }


    /* =====================================
       PROFILE NOT FOUND
    ===================================== */

    if (!profile) {

        return (
            <div className="student-profile-message">

                <Alert variant="warning">
                    Student profile not found.
                </Alert>

            </div>
        );

    }


    /* =====================================
       PROFILE VIEW
    ===================================== */

    return (
        <StudentProfileView

            profile={profile}

            activeProjects={
                activeProjects
            }

            completedProjects={
                completedProjects
            }

            mode={
                isOwner
                    ? "edit"
                    : "view"
            }

            onProfileUpdated={
                isOwner
                    ? setProfile
                    : undefined
            }

        />
    );

};


export default Profile;