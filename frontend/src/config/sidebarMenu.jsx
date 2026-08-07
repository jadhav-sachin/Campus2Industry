import icons from "./icons";

const StudentMenu = [
    {
        title: "Dashboard",
        path: "/student/dashboard",
        icon: icons.icon_dashboard,
    },
     {
        title: "Profile",
        path: "/student/profile",
        icon: icons.icon_profile,
    },
    {
        title: "Projects",
        path: "/student/projects/",
        icon: icons.icon_projects,
    },
    // {
    //     title: "Mentors",
    //     path: "/student/mentors",
    //     icon: icons.icon_mentor,
    // },
    // {
    //     title: "Applications",
    //     path: "/student/applications",
    //     icon: icons.icon_applications,
    // },
    {
        title: "Saved",
        path: "/student/saved",
        icon: icons.icon_save,
    }
];

const clientMenu = [
    {
        title: "Dashboard",
        path: "/client/dashboard",
        icon: icons.icon_dashboard,
    },
     {
        title: "Profile",
        path: "/client/profile",
        icon: icons.icon_profile,
    },
    {
        title: "Projects",
        path: "/client/projects",
        icon: icons.icon_projects,
    },
    {
        title: "Applicants",
        path: "/client/applicants",
        icon: icons.icon_applicants,
    },
    // {
    //     title: "Drafts",
    //     path: "/client/drafts",
    //     icon: icons.icon_drafts,
    // }
];

const mentorMenu = [
    {
        title: "Dashboard",
        path: "/mentor/dashboard",
        icon: icons.icon_dashboard,
    },
    {
        title: "Profile",
        path: "/mentor/profile",
        icon: icons.icon_profile,
    },
    {
        title: "Projects",
        path: "/mentor/projects",
        icon: icons.icon_projects,
    },
    
    {
        title: "Requests",
        path: "/mentor/requests",
        icon: icons.icon_requests,
    },
    // {
    //     title: "Messages",
    //     path: "/mentor/messages",
    //     icon: icons.icon_messages,
    // }
];

const adminMenu = [
    {
        title: "Dashboard",
        path: "/admin/dashboard",
        icon: icons.icon_dashboard,
    },
    {
        title: "Users",
        path: "/admin/users",
        icon: icons.icon_users,
    },
    {
        title: "Contact Requests",
        path: "/admin/contactrequests",
        icon: icons.icon_projects,
    },
    {
        title: "Projects",
        path: "/admin/projects",
        icon: icons.icon_projects,
    },
    {
        title: "Platform Analysis",
        path: "/admin/platform-analysis",
        icon: icons.icon_platform_analysis,
    }
];

const userMenu = {
    student: StudentMenu,
    client: clientMenu,
    mentor: mentorMenu,
    admin: adminMenu
};

const getSidebarMenu = (role) => userMenu[role] || [];

export default getSidebarMenu;