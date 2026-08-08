import React from 'react'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import AdminLayout from '../layouts/AdminLayout'

import Dashboard from "../pages/dashboard1/Dashboard"
import Profile from "../pages/proflle/Adminprofile"
const AppRoutes = () => {
  return (
    <>
      <BrowserRouter>
        <Routes>k
            <Route path="/admin" element={<AdminLayout />}>
                <Route index element={<Navigate to="dashboard" replace/>} />
                <Route path="dashboard" element={<Dashboard />} />
                <Route path="profile" element={<Profile />} />
            </Route>
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default AppRoutes
