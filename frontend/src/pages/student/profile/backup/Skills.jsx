import React, { useEffect, useState } from "react";
import { Card, Row, Col, Button, Form } from "react-bootstrap";

import {
    FaHtml5,
    FaCss3Alt,
    FaJs,
    FaReact,
    FaNodeJs,
    FaPython,
    FaJava,
    FaPhp,
    FaGitAlt,
    FaGithub,
    FaDocker,
    FaAws,
    FaAngular,
    FaVuejs,
    FaBootstrap,
    FaCode,
    FaEdit,
    FaSave,
    FaTimes,
} from "react-icons/fa";

import {
    SiMongodb,
    SiExpress,
    SiTypescript,
    SiNextdotjs,
    SiTailwindcss,
    SiFirebase,
    SiMysql,
    SiPostgresql,
    SiRedis,
    SiRedux,
    SiVite,
    SiCplusplus,
    SiC,
    SiKotlin,
    SiFlutter,
    SiDjango,
    SiGraphql,
    SiPostman,
    SiKubernetes,
} from "react-icons/si";

import axios from "axios";

import "../../../assets/CSS/Pages/Student/Profile/Skills.css";


const skillIcons = {
    html: <FaHtml5 />,
    html5: <FaHtml5 />,

    css: <FaCss3Alt />,
    css3: <FaCss3Alt />,

    javascript: <FaJs />,
    js: <FaJs />,

    typescript: <SiTypescript />,

    react: <FaReact />,
    "react.js": <FaReact />,
    reactjs: <FaReact />,

    node: <FaNodeJs />,
    "node.js": <FaNodeJs />,
    nodejs: <FaNodeJs />,

    express: <SiExpress />,
    "express.js": <SiExpress />,

    mongodb: <SiMongodb />,
    mongo: <SiMongodb />,

    python: <FaPython />,
    java: <FaJava />,
    php: <FaPhp />,

    angular: <FaAngular />,
    vue: <FaVuejs />,

    bootstrap: <FaBootstrap />,
    tailwind: <SiTailwindcss />,

    mysql: <SiMysql />,
    postgresql: <SiPostgresql />,
    postgres: <SiPostgresql />,

    redis: <SiRedis />,
    redux: <SiRedux />,
    firebase: <SiFirebase />,

    next: <SiNextdotjs />,
    "next.js": <SiNextdotjs />,
    nextjs: <SiNextdotjs />,

    vite: <SiVite />,

    git: <FaGitAlt />,
    github: <FaGithub />,

    docker: <FaDocker />,
    aws: <FaAws />,

    c: <SiC />,
    "c++": <SiCplusplus />,
    cpp: <SiCplusplus />,

    kotlin: <SiKotlin />,
    flutter: <SiFlutter />,
    django: <SiDjango />,
    graphql: <SiGraphql />,
    postman: <SiPostman />,
    kubernetes: <SiKubernetes />,
};


const getSkillIcon = (skill) => {

    const normalizedSkill =
        skill.toLowerCase().trim();

    return (
        skillIcons[normalizedSkill] ||
        <FaCode />
    );
};


const Skills = ({
    profile,
    onProfileUpdated,
    mode = "edit",
}) => {

    const isReadOnly =
        mode === "view";


    const [isEditing, setIsEditing] =
        useState(false);

    const [skills, setSkills] =
        useState([]);

    const [saving, setSaving] =
        useState(false);

    const [error, setError] =
        useState("");


    // ========================================
    // Load Skills
    // ========================================

    useEffect(() => {

        if (profile) {

            setSkills(
                profile.skills || []
            );

        }

    }, [profile]);


    // ========================================
    // Skill Change
    // ========================================

    const handleSkillChange = (
        index,
        value
    ) => {

        setSkills((prev) =>
            prev.map(
                (skill, i) =>
                    i === index
                        ? value
                        : skill
            )
        );

    };


    // ========================================
    // Add Skill
    // ========================================

    const handleAddSkill = () => {

        if (isReadOnly) {
            return;
        }

        setSkills((prev) => [
            ...prev,
            "",
        ]);

    };


    // ========================================
    // Remove Skill
    // ========================================

    const handleRemoveSkill = (
        index
    ) => {

        if (isReadOnly) {
            return;
        }

        setSkills((prev) =>
            prev.filter(
                (_, i) => i !== index
            )
        );

    };


    // ========================================
    // Start Editing
    // ========================================

    const handleStartEditing = () => {

        if (isReadOnly) {
            return;
        }

        setError("");
        setIsEditing(true);

    };


    // ========================================
    // Cancel
    // ========================================

    const handleCancel = () => {

        setSkills(
            profile.skills || []
        );

        setError("");
        setIsEditing(false);

    };


    // ========================================
    // Save
    // ========================================

    const handleSave = async () => {

        try {

            setSaving(true);
            setError("");


            const token =
                localStorage.getItem("token");


            if (!token) {

                setError(
                    "You are not authenticated."
                );

                return;

            }


            const cleanedSkills =
                skills
                    .map((skill) =>
                        skill.trim()
                    )
                    .filter(Boolean);


            const response =
                await axios.put(
                    "http://localhost:8080/api/student/profile",
                    {
                        skills:
                            cleanedSkills,
                    },
                    {
                        headers: {
                            Authorization:
                                `Bearer ${token}`,
                        },
                    }
                );


            onProfileUpdated(
                response.data.data
            );

            setIsEditing(false);

        } catch (error) {

            console.error(
                "Failed to update skills:",
                error
            );

            setError(
                error.response?.data?.message ||
                "Failed to update skills."
            );

        } finally {

            setSaving(false);

        }

    };


    // ========================================
    // Safety
    // ========================================

    if (!profile) {
        return null;
    }


    // ========================================
    // Render
    // ========================================

    return (

        <Card>

            <Card.Body>

                {/* ====================================
                    Header
                ==================================== */}

                <div className="
                    d-flex
                    justify-content-between
                    align-items-center
                    mb-4
                ">

                    <h4 className="mb-0">
                        Technical Skills
                    </h4>


                    {!isReadOnly &&
                        !isEditing && (

                        <Button
                            variant="outline-primary"
                            size="sm"
                            onClick={
                                handleStartEditing
                            }
                        >

                            <FaEdit className="me-1" />

                            Edit

                        </Button>

                    )}

                </div>


                {/* ====================================
                    Error
                ==================================== */}

                {error && (

                    <div className="alert alert-danger">

                        {error}

                    </div>

                )}


                {/* ====================================
                    View Mode
                ==================================== */}

                {!isEditing ? (

                    <Row className="g-4">

                        {skills.length > 0 ? (

                            skills.map(
                                (
                                    skill,
                                    index
                                ) => (

                                    <Col
                                        lg={6}
                                        md={6}
                                        key={`${skill}-${index}`}
                                    >

                                        <div className="skill-item">

                                            <div className="skill-icon">

                                                {getSkillIcon(
                                                    skill
                                                )}

                                            </div>


                                            <div className="skill-content">

                                                <div className="skill-header">

                                                    <h6>
                                                        {skill}
                                                    </h6>

                                                </div>

                                            </div>

                                        </div>

                                    </Col>

                                )
                            )

                        ) : (

                            <Col>

                                <p className="
                                    text-muted
                                    mb-0
                                ">

                                    No skills added yet.

                                </p>

                            </Col>

                        )}

                    </Row>

                ) : (

                    /* ====================================
                       Edit Mode
                    ==================================== */

                    <div>

                        {skills.map(
                            (
                                skill,
                                index
                            ) => (

                                <div
                                    key={index}
                                    className="
                                        d-flex
                                        gap-2
                                        mb-3
                                    "
                                >

                                    <Form.Control
                                        type="text"
                                        value={skill}
                                        placeholder="
                                            Enter skill
                                        "
                                        onChange={(e) =>
                                            handleSkillChange(
                                                index,
                                                e.target.value
                                            )
                                        }
                                    />


                                    <Button
                                        variant="
                                            outline-danger
                                        "
                                        onClick={() =>
                                            handleRemoveSkill(
                                                index
                                            )
                                        }
                                    >

                                        <FaTimes />

                                    </Button>

                                </div>

                            )
                        )}


                        <Button
                            variant="outline-primary"
                            size="sm"
                            onClick={
                                handleAddSkill
                            }
                        >

                            + Add Skill

                        </Button>

                    </div>

                )}


                {/* ====================================
                    Save / Cancel
                ==================================== */}

                {isEditing && (

                    <div className="
                        d-flex
                        justify-content-end
                        gap-2
                        mt-4
                    ">

                        <Button
                            variant="secondary"
                            onClick={
                                handleCancel
                            }
                            disabled={saving}
                        >

                            <FaTimes
                                className="me-1"
                            />

                            Cancel

                        </Button>


                        <Button
                            variant="primary"
                            onClick={
                                handleSave
                            }
                            disabled={saving}
                        >

                            <FaSave
                                className="me-1"
                            />

                            {saving
                                ? "Saving..."
                                : "Save"}

                        </Button>

                    </div>

                )}

            </Card.Body>

        </Card>
    );
};

export default Skills;