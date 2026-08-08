import {
  FaUserGraduate,
  FaChalkboardTeacher,
  FaBuilding,
  FaProjectDiagram,
  FaSpinner,
  FaCheckCircle,
  FaFolderOpen,
} from "react-icons/fa";

export const dashboardData = {
  users: [
    {
      id: 1,
      title: "Students",
      value: 12568,
      icon: FaUserGraduate,
      color: "primary",
    },
    {
      id: 2,
      title: "Mentors",
      value: 1245,
      icon: FaChalkboardTeacher,
      color: "success",
    },
    {
      id: 3,
      title: "Clients",
      value: 532,
      icon: FaBuilding,
      color: "warning",
    },
  ],

  projects: [
    {
      id: 1,
      title: "Total Projects",
      value: 1326,
      icon: FaProjectDiagram,
      color: "primary",
    },
    {
      id: 2,
      title: "Active",
      value: 812,
      icon: FaSpinner,
      color: "success",
    },
    {
      id: 3,
      title: "Completed",
      value: 432,
      icon: FaCheckCircle,
      color: "info",
    },
    {
      id: 4,
      title: "Open",
      value: 654,
      icon: FaFolderOpen,
      color: "warning",
    },
  ],
};