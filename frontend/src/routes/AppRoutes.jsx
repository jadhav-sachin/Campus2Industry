import React from 'react'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'

import Home from "../pages/public/home/HomePage"
import Login from "../pages/public/Login"
import SignUp from "../pages/public/SignUp"

import DashBoardLayout from '../layouts/DashBoardLayout'

import StudentDashboard from '../pages/student/dashboard/Dashboard'
import StudentProjects from '../pages/student/projects/Projects'
import StudentProfile from '../pages/student/profile/Profile'

import ClientDashboard from '../pages/client/dashboard/Dashboard'
import ClientProjects from '../pages/client/projects/Projects'
import ClientProfile from '../pages/client/profile/Profile'

import MentorDashboard from '../pages/mentor/dashboard/Dashboard'
import MentorProjects from '../pages/mentor/projects/Projects'
import MentorProfile from '../pages/mentor/profile/Profile'

import AdminDashboard from '../pages/admin/dashboard1/Dashboard'
import AdminProfile from '../pages/admin/proflle/Profile'

const AppRoutes = () => {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<SignUp />} />

          <Route path="/student" element={<DashBoardLayout />}>
            <Route index element={<Navigate to="dashboard" replace />} />
            <Route path="dashboard" element={<StudentDashboard />} />
            <Route path="projects" element={<StudentProjects />} />
            <Route path="profile" element={<StudentProfile />} />
          </Route>

          <Route path="/client" element={<DashBoardLayout />}>
            <Route index element={<Navigate to="dashboard" replace />} />
            <Route path="dashboard" element={<ClientDashboard />} />
            <Route path="projects" element={<ClientProjects />} />
            <Route path="profile" element={<ClientProfile />} />
          </Route>

          <Route path="/mentor" element={<DashBoardLayout />}>
            <Route index element={<Navigate to="dashboard" replace />} />
            <Route path="dashboard" element={<MentorDashboard />} />
            <Route path="projects" element={<MentorProjects />} />
            <Route path="profile" element={<MentorProfile />} />
          </Route>

          <Route path='/admin' element={<DashBoardLayout />}>
            <Route index element={<Navigate to="dashboard" replace />} />
            <Route path="dashboard" element={<AdminDashboard />} />
            <Route path="profile" element={<AdminProfile />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default AppRoutes
