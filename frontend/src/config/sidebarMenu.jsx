
const StudentMenu = [
    {
        title: "Dashboard",
        path: "/student/dashboard",
    },
     {
        title: "Profile",
        path: "/student/profile",
    },
    {
        title: "Projects",
        path: "/student/projects/",
    },
];

const clientMenu = [
    {
        title: "Dashboard",
        path: "/client/dashboard",
    },
     {
        title: "Profile",
        path: "/client/profile",
    },
    {
        title: "Projects",
        path: "/client/projects",
    },
    {
        title: "Applicants",
        path: "/client/applicants",
    },

];

const mentorMenu = [
    {
        title: "Dashboard",
        path: "/mentor/dashboard",
    },
    {
        title: "Profile",
        path: "/mentor/profile",
    },
    {
        title: "Projects",
        path: "/mentor/projects",
    },
    
    {
        title: "Requests",
        path: "/mentor/requests",
    },
];

const userMenu = {
    student: StudentMenu,
    client: clientMenu,
    mentor: mentorMenu,};

const getSidebarMenu = (role) => userMenu[role] || [];

export default getSidebarMenu;