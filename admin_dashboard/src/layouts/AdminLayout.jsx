import { useState } from "react";

import Sidebar from "../components/Sidebar";
import Header from "../components/Header";
import Footer from "../components/Footer";
import Breadcrumb from "../components/Breadcrumb";

function AdminLayout({children}) {

  const [collapsed,setCollapsed]=useState(false);

  return(

    <div className="main-layout">

      <Sidebar
        collapsed={collapsed}
        setCollapsed={setCollapsed}
      />

      <div className="content">

        <Header
          toggleSidebar={()=>
            setCollapsed(!collapsed)
          }
        />

        <div className="page-content">

          <Breadcrumb/>

          {children}

        </div>

        <Footer/>

      </div>

    </div>

  )

}

export default AdminLayout;