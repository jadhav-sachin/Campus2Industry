import { 
  BsPeople, 
  BsPersonCheck, 
  BsBriefcase, 
  BsGridFill, 
  BsHourglassSplit, 
  BsCheckCircle, 
  BsFolder2Open, 
  BsFileEarmarkText,
  BsBarChartLine 
} from 'react-icons/bs';

export const userStatsData = [
  {
    id: 'total-students',
    title: 'Total Students',
    count: '12,568',
    bgClass: 'bg-soft-blue',
    iconClass: 'bg-white text-primary',
    Icon: BsPeople,
  },
  {
    id: 'total-mentors',
    title: 'Total Mentors',
    count: '1,245',
    bgClass: 'bg-soft-green',
    iconClass: 'bg-success text-white',
    Icon: BsPersonCheck,
  },
  {
    id: 'total-clients',
    title: 'Total Clients',
    count: '532',
    bgClass: 'bg-soft-purple',
    iconClass: 'bg-purple text-white',
    Icon: BsBriefcase,
  },
];

export const projectStatsData = [
  {
    id: 'total-projects',
    title: 'Total Projects',
    count: '1,326',
    bgClass: 'bg-soft-blue',
    iconClass: 'bg-white text-primary',
    Icon: BsGridFill,
  },
  {
    id: 'active-projects',
    title: 'Active Projects',
    count: '812',
    bgClass: 'bg-soft-green',
    iconClass: 'bg-success text-white',
    Icon: BsHourglassSplit,
  },
  {
    id: 'completed-projects',
    title: 'Completed Projects',
    count: '432',
    bgClass: 'bg-soft-purple',
    iconClass: 'bg-purple text-white',
    Icon: BsCheckCircle,
  },
  {
    id: 'open-applications',
    title: 'Open for Applications',
    count: '654',
    bgClass: 'bg-soft-amber',
    iconClass: 'bg-white text-warning',
    Icon: BsFolder2Open,
  },
];

export const quickAccessData = [
  {
    id: 'manage-users',
    title: 'Manage Users',
    subtitle: 'Students, Mentors, Clients',
    bgClass: 'bg-soft-blue',
    iconClass: 'bg-white text-primary',
    arrowClass: 'text-primary',
    Icon: BsPeople,
  },
  {
    id: 'manage-projects',
    title: 'Manage Projects',
    subtitle: 'View & organize projects',
    bgClass: 'bg-soft-green',
    iconClass: 'bg-success text-white',
    arrowClass: 'text-success',
    Icon: BsBriefcase,
  },
  {
    id: 'view-applications',
    title: 'View Applications',
    subtitle: 'Check student applications',
    bgClass: 'bg-soft-purple',
    iconClass: 'bg-purple text-white',
    arrowClass: 'text-purple',
    Icon: BsFileEarmarkText,
  },
  {
    id: 'view-analytics',
    title: 'View Analytics',
    subtitle: 'Platform insights',
    bgClass: 'bg-soft-amber',
    iconClass: 'bg-white text-warning',
    arrowClass: 'text-warning',
    Icon: BsBarChartLine,
  },
];

export const skillsData = [
  { name: 'JavaScript', value: 90, variant: 'primary' },
  { name: 'Python', value: 75, variant: 'primary' },
  { name: 'React.js', value: 70, variant: 'primary' },
  { name: 'Data Science', value: 55, variant: 'success' },
  { name: 'Machine Learning', value: 45, variant: 'info' },
];