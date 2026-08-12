import React from "react";
import { Row, Col } from "react-bootstrap";

import ProfileBanner from "./ProfileBanner";
import Stats from "./Stats";
import AboutMe from "./AboutMe";
import Skills from "./Skills";
import FeaturedProjects from "./FeaturedProjects";
import Education from "./Education";
import Certificate from "./Certificate";
import SocialLinks from "./SocialLinks";

import "../../../assets/CSS/Pages/Student/Profile/Dashboard.css";

const StudentProfileView = ({
    profile,
    activeProjects = 0,
    completedProjects = 0,

    // ========================================
    // Profile Mode
    // ========================================
    // edit → own profile
    // view → another user's profile
    // ========================================

    mode = "view",

    // ========================================
    // Profile Update Callback
    // ========================================

    onProfileUpdated,
}) => {

    // ========================================
    // Safety
    // ========================================

    if (!profile) {
        return null;
    }


    // ========================================
    // Read Only State
    // ========================================

    const isReadOnly =
        mode === "view";


    // ========================================
    // Render
    // ========================================

    return (

        <div>

            {/* ========================================
                Profile Banner
            ======================================== */}

            <ProfileBanner
                profile={profile}
                mode={mode}
                isReadOnly={isReadOnly}
                onProfileUpdated={
                    onProfileUpdated
                }
            />


            {/* ========================================
                Stats
            ======================================== */}

            <Stats
                profile={profile}
                activeProjects={
                    activeProjects
                }
                completedProjects={
                    completedProjects
                }
                mode={mode}
                isReadOnly={isReadOnly}
            />


            {/* ========================================
                About Me
            ======================================== */}

            <AboutMe
                profile={profile}
                mode={mode}
                isReadOnly={isReadOnly}
                onProfileUpdated={
                    onProfileUpdated
                }
            />


            {/* ========================================
                Skills
            ======================================== */}

            <Skills
                profile={profile}
                mode={mode}
                isReadOnly={isReadOnly}
                onProfileUpdated={
                    onProfileUpdated
                }
            />


            {/* ========================================
                Featured Projects
            ======================================== */}

            <FeaturedProjects
                profile={profile}
                mode={mode}
                isReadOnly={isReadOnly}
            />


            {/* ========================================
                Education + Certificate + Social
            ======================================== */}

            <Row className="mt-4">

                {/* ====================================
                    Education + Certificate
                ==================================== */}

                <Col lg={9}>

                    <Row>

                        <Col lg={5}>

                            <Education
                                profile={profile}
                                mode={mode}
                                isReadOnly={
                                    isReadOnly
                                }
                                onProfileUpdated={
                                    onProfileUpdated
                                }
                            />

                        </Col>


                        <Col lg={7}>

                            <Certificate
                                profile={profile}
                                mode={mode}
                                isReadOnly={
                                    isReadOnly
                                }
                                onProfileUpdated={
                                    onProfileUpdated
                                }
                            />

                        </Col>

                    </Row>

                </Col>


                {/* ====================================
                    Social Links
                ==================================== */}

                <Col lg={3}>

                    <SocialLinks
                        profile={profile}
                        mode={mode}
                        isReadOnly={
                            isReadOnly
                        }
                        onProfileUpdated={
                            onProfileUpdated
                        }
                    />

                </Col>

            </Row>

        </div>
    );
};

export default StudentProfileView;