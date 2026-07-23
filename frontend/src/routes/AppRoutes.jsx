import React from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'

import DashBoardLayout from '../layouts/DashBoardLayout'

import StudentDashboard from '../Pages/Student/Dashboard'
import StudentProjects from '../Pages/Student/Projects'
import StudentProfile from '../Pages/Student/Profile'

import ClientDashboard from '../Pages/Client/Dashboard'
import ClientProjects from '../Pages/Client/Projects'
import ClientProfile from '../Pages/Client/Profile'

import MentorDashboard from '../Pages/Mentor/Dashboard'
import MentorProjects from '../Pages/Mentor/Projects'
import MentorProfile from '../Pages/Mentor/Profile'

const AppRoutes = () => {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/student" element={<DashBoardLayout />}>
            <Route path="dashboard" element={<StudentDashboard />} />
            <Route path="projects" element={<StudentProjects />} />
            <Route path="profile" element={<StudentProfile />} />
          </Route>

          <Route path="/client" element={<DashBoardLayout />}>
            <Route path="dashboard" element={<ClientDashboard />} />
            <Route path="projects" element={<ClientProjects />} />
            <Route path="profile" element={<ClientProfile />} />
          </Route>

          <Route path="/mentor" element={<DashBoardLayout />}>
            <Route path="dashboard" element={<MentorDashboard />} />
            <Route path="projects" element={<MentorProjects />} />
            <Route path="profile" element={<MentorProfile />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default AppRoutes
