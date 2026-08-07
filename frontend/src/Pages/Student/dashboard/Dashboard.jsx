import { useNavigate } from "react-router-dom";

import WelcomeBanner from "./WelcomeBanner";
import StatsCards from "./StatsCards";
import DashboardProjects from "./Dashboardprojects";
import { stats, projects } from "../../../data/student/DashboardData";
import Projects from '../projects/Projects'
import axios from "axios";
import { useEffect, useState } from "react";
const Dashboard = () => {

    const [student, setStudent] = useState({});

    useEffect(() => {

    const fetchProfile = async () => {

        try {

            const email = localStorage.getItem("email");

            const res = await axios.get(
                `http://localhost:8080/getUser/${email}`
            );

            setStudent(res.data);

        } catch (err) {

            console.log(err);

        }

    };

    fetchProfile();

}, []);

    return (
        <>
            <WelcomeBanner student={student} />
            <StatsCards stats={stats} />
            {/* <DashboardProjects projects={projects} /> */}
            <div style={{marginTop:'2%',position:'sticky',top:'70px',zIndex:"100",padding:"16pxm 0"}}>
                {/* <Projects /> */}
            </div>
        </>
    );
};

export default Dashboard;