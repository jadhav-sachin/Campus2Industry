import AdminLayout from "../layouts/AdminLayout";
import DashboardCards from "../components/DashboardCards";
import SalesChart from "../components/SalesChart";
import RevenueChart from "../components/RevenueChart";
import RecentOrders from "../components/RecentOrders";

function Dashboard() {

  return (

    <AdminLayout>

      <h2 className="mb-4">

        Dashboard

      </h2>

      <DashboardCards />

      <div className="row mt-4">

        <div className="col-lg-8">

          <SalesChart />

        </div>

        <div className="col-lg-4">

          <RevenueChart />

        </div>

      </div>

      <RecentOrders />

    </AdminLayout>

  )

}

export default Dashboard;