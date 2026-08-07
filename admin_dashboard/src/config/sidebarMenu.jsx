import icons from "./icons";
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
    }
];

const sidebarMenu = () => {
  return adminMenu;
}

export default sidebarMenu;
