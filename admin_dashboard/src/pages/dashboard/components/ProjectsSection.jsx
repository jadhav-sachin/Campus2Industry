import React from 'react'
import { dashboardData } from '../../../../data/admin/DashboardData'
import {Row, Col} from 'react-bootstrap'
import StatsCard from '../../../../components/cards/StatsCard'

const ProjectsSection = () => {
    return (
        <>
            <Row>
                {dashboardData.projects.map((project) => (
                    <Col key={project.id}>
                        <StatsCard {...project} />
                    </Col>
                ))}
            </Row>
        </>
    )
}

export default ProjectsSection
