import React from 'react'
import {Row, Col} from 'react-bootstrap'
import ProjectCard from "./components/common/ProjectCard"
import {projects} from './data/projectsdata'
import Dashboard from './pages/admin/dashboard/Dashboard'
import Profile from './pages/admin/proflle/Profile'
const App2 = () => {
    return (
        <>

            {/* <Row className="g-4">
                {projects.map((project) => (
                    <Col
                        key={project.id}
                        xl={4}
                        lg={6}
                        md={6}
                        sm={12}
                    >
                        <ProjectCard
                            project={project}
                            role="student"
                            onClick={(project) => console.log(project)}
                            onSave={(id) => console.log("Saved:", id)}
                        />
                    </Col>
                ))}
            </Row> */}

            <Profile/>
        </>
    )
}

export default App2