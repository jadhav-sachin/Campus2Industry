import React from "react";
import AppRoutes from "./Routes/AppRoutes";
import Profile from "./Pages/Student/Profile/Dashboard";
import { BrowserRouter,Routes,Route } from "react-router-dom";
import LandingPage from "./Pages/Home/HomePage"
import Selection from "./Pages/SelectionPage.jsx"
function App() {
  return (
  <>
    {/* <AppRoutes /> */}
    <BrowserRouter>
      <Routes>
        <Route path="" element={<LandingPage/>}/>
        <Route path="role" element={<Selection/>}/>
        <Route path="student" element={<Profile/>}/>
      </Routes>
    </BrowserRouter>
  </>
  )
}

export default App;