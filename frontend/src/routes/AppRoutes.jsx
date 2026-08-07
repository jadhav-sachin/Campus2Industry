import React from 'react'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'

import Home from "../pages/public/home/HomePage"
import Login from "../pages/public/Login"
import SignUp from "../pages/public/SignUp"
import SelectionPage from "../pages/public/SelectionPage"

import DashBoardLayout from '../layouts/DashBoardLayout'

import StudentDashboard from '../pages/student/dashboard/Dashboard'
import StudentProjects from '../pages/student/projects/Projects'
import StudentProfile from '../pages/student/profile/Profile'
import StudentWorkspace from '../pages/student/projects/Workspace'

import ClientDashboard from '../pages/client/dashboard/Dashboard'
import ClientProjects from '../pages/client/projects/Projects'
import ClientWorkspace from '../pages/client/projects/Workspace'
import ClientProfile from '../pages/client/profile/Profile'
import ClientApplicants from "../pages/client/applicants/Applicants"

import MentorDashboard from '../pages/mentor/dashboard/Dashboard'
import MentorProjects from '../pages/mentor/projects/Projects'
import MentorWorkspace from '../pages/mentor/projects/Workspace'
import MentorProfile from '../pages/mentor/profile/Profile'
import MentorRequests from '../pages/mentor/requests/Requests'

const AppRoutes = () => {
  return (
    <>
      <BrowserRouter>
        <Routes>

          <Route path="/test" element={<h1>TEST ROUTE</h1>} />

          {/* Public Routes */}
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<SignUp />} />
          <Route path="/SelectionPage" element={<SelectionPage />} />

          {/* Student Routes */}
          <Route path="/student" element={<DashBoardLayout />}>
            <Route index element={<Navigate to="dashboard" replace />} />
            <Route path="dashboard" element={<StudentDashboard />} />
            <Route path="projects" element={<StudentProjects />} />
            <Route path="projects/:id" element={<StudentWorkspace />} />
            <Route path="profile" element={<StudentProfile />} />
          </Route>

          {/* Client Routes */}
          <Route path="/client" element={<DashBoardLayout />}>
            <Route index element={<Navigate to="dashboard" replace />} />
            <Route path="dashboard" element={<ClientDashboard />} />
            <Route path="projects" element={<ClientProjects />} />
            <Route path="projects/:id" element={<ClientWorkspace />} />
            <Route path="profile" element={<ClientProfile />} />
            <Route path="applicants" element={<ClientApplicants />} />
          </Route>

          {/* Mentor Routes */}
          <Route path="/mentor" element={<DashBoardLayout />}>
            <Route index element={<Navigate to="dashboard" replace />} />
            <Route path="dashboard" element={<MentorDashboard />} />
            <Route path="projects" element={<MentorProjects />} />
            <Route path="projects/:id" element={<MentorWorkspace/>} />
            <Route path="profile" element={<MentorProfile />} />
            <Route path="requests" element={<MentorRequests />} />
          </Route>

          {/* Admin Routes
        <Route path="/admin" element={<DashBoardLayout />}>
          <Route index element={<Navigate to="dashboard" replace />} />
          <Route path="dashboard" element={<AdminDashboard />} />
          <Route path="profile" element={<AdminProfile />} />
          <Route path="users" element={<UserSection />} />
          <Route path="contactrequests" element={<ContactRequests />} />
        </Route> */}

        </Routes>
      </BrowserRouter>
    </>
  )
}

export default AppRoutes
