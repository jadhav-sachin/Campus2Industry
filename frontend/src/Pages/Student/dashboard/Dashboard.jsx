import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

import WelcomeBanner from "./WelcomeBanner";
import StatsCards from "./StatsCards";
import DashboardProjects from "./Dashboardprojects";
import { student, stats, projects } from "../../../data/student/DashboardData";
import Projects from '../projects/Projects'
const Dashboard = () => {

    return (
        <>
            <WelcomeBanner student={student} />
            <StatsCards stats={stats} />
            {/* <DashboardProjects projects={projects} /> */}
            <div>
                <Projects />
            </div>
        </>
    );
};

export default Dashboard;