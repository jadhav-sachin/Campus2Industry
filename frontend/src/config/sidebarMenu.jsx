import icons from "./icons";

const StudentMenu = [
    {
        title: "Dashboard",
        path: "/student/dashboard",
        icon: icons.icon_dashboard,
    },
    {
        title: "Projects",
        path: "/student/projects",
        icon: icons.icon_projects,
    },
    {
        title: "Mentors",
        path: "/student/mentors",
        icon: icons.icon_mentor,
    },
    {
        title: "Applications",
        path: "/student/applications",
        icon: icons.icon_applications,
    },
    {
        title: "Saved",
        path: "/student/saved",
        icon: icons.icon_save,
    },
    {
        title: "Messages",
        path: "/student/messages",
        icon: icons.icon_messages,
    },
    {
        title: "Notifications",
        path: "/student/notifications",
        icon: icons.icon_notifications,
    },
    {
        title: "Settings",
        path: "/student/settings",
        icon: icons.icon_settings,
    },
    {
        title: "Help & Assistant",
        path: "/student/help",
        icon: icons.icon_help,
    },
];

const clientMenu = [
    {
        title: "Dashboard",
        path: "/client/dashboard",
        icon: icons.icon_dashboard,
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
    {
        title: "Messages",
        path: "/client/messages",
        icon: icons.icon_messages,
    },
    {
        title: "Notifications",
        path: "/client/notifications",
        icon: icons.icon_notifications,
    },
    {
        title: "Drafts",
        path: "/client/drafts",
        icon: icons.icon_drafts,
    },
    {
        title: "Settings",
        path: "/client/settings",
        icon: icons.icon_settings,
    },
    {
        title: "Help & Assistant",
        path: "/client/help",
        icon: icons.icon_help,
    },
];

const mentorMenu = [
    {
        title: "Dashboard",
        path: "/mentor/dashboard",
        icon: icons.icon_dashboard,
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
    {
        title: "Messages",
        path: "/mentor/messages",
        icon: icons.icon_messages,
    },
    {
        title: "Notifications",
        path: "/mentor/notifications",
        icon: icons.icon_notifications,
    },
    {
        title: "Settings",
        path: "/mentor/settings",
        icon: icons.icon_settings,
    },
    {
        title: "Help & Assistant",
        path: "/mentor/help",
        icon: icons.icon_help,
    },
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
        title: "Projects",
        path: "/admin/projects",
        icon: icons.icon_projects,
    },
    {
        title: "Platform Analysis",
        path: "/admin/platform-analysis",
        icon: icons.icon_platform_analysis,
    },
    {
        title: "Notifications",
        path: "/admin/notifications",
        icon: icons.icon_notifications,
    },
    {
        title: "Settings",
        path: "/admin/settings",
        icon: icons.icon_settings,
    },


];

const userMenu = {
    student: StudentMenu,
    client: clientMenu,
    mentor: mentorMenu,
    admin: adminMenu
};

const getSidebarMenu = (role) => userMenu[role] || [];

export default getSidebarMenu;