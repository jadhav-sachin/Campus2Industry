import {
  FaUsers,
  FaUserGraduate,
  FaBuilding,
  FaBriefcase,
  FaUserShield,
} from "react-icons/fa";

export const profile = {
  name: "John Anderson",
  role: "Super Administrator",
  email: "john.anderson@company.com",
  phone: "+91 9876543210",
  location: "Nashik, India",
  image: "https://i.pravatar.cc/150?img=12",
};

export const stats = [
  {
    id: 1,
    title: "Total Users",
    value: "12,842",
    icon: FaUsers,
    color: "#EEF2FF",
  },
  {
    id: 2,
    title: "Students",
    value: "8,976",
    icon: FaUserGraduate,
    color: "#ECFDF5",
  },
  {
    id: 3,
    title: "Companies",
    value: "428",
    icon: FaBuilding,
    color: "#FEF3C7",
  },
  {
    id: 5,
    title: "Admins",
    value: "15",
    icon: FaUserShield,
    color: "#E0F2FE",
  },
];

export const about = 
  "Experienced administrator responsible for managing users, companies, students, placements, reports, and overall platform operations. Focused on maintaining a secure and efficient system.";

export const permissions = [
  "User Management",
  "Company Management",
  "Student Management",
  "Job & Internship Management",
  "Reports & Analytics",
  "System Settings",
];


export const security = {
  lastLogin: "27 July 2026",
  loginMethod: "Email & Password",
  twoFactor: "Enabled",
};

export const personalInfo = {
  employeeId: "ADM001",
  department: "Administration",
  joiningDate: "10 Jan 2024",
  status: "Active",
};