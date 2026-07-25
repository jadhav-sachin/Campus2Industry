import React, { useState } from "react";
import AppRoutes from "./Routes/AppRoutes";

function App() {
  const [isOpen, setIsOpen] = useState(true);
  return (
    <>
      <AppRoutes />
    </> 
  )
}

export default App;