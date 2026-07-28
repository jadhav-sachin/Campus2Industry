import {
  FaUsers,
  FaShoppingCart,
  FaBoxOpen,
  FaDollarSign,
  FaUserClock,
  FaClipboardCheck,
  FaChartLine,
  FaEye,
} from "react-icons/fa";

const cardData = [
  {
    title: "Total Users",
    value: "2,540",
    color: "primary",
    icon: <FaUsers />,
  },
  {
    title: "Total Products",
    value: "350",
    color: "success",
    icon: <FaBoxOpen />,
  },
  {
    title: "Orders",
    value: "1,280",
    color: "warning",
    icon: <FaShoppingCart />,
  },
  {
    title: "Revenue",
    value: "₹2,50,000",
    color: "danger",
    icon: <FaDollarSign />,
  },
  {
    title: "Visitors",
    value: "8,240",
    color: "info",
    icon: <FaEye />,
  },
  {
    title: "Pending Orders",
    value: "35",
    color: "secondary",
    icon: <FaUserClock />,
  },
  {
    title: "Completed",
    value: "920",
    color: "success",
    icon: <FaClipboardCheck />,
  },
  {
    title: "Growth",
    value: "+18%",
    color: "dark",
    icon: <FaChartLine />,
  },
];

function DashboardCards() {
  return (
    <div className="row">

      {cardData.map((card, index) => (

        <div className="col-lg-3 col-md-6 mb-4" key={index}>

          <div className={`card dashboard-card border-0 bg-${card.color} text-white`}>

            <div className="card-body">

              <div className="d-flex justify-content-between align-items-center">

                <div>
                  <h6>{card.title}</h6>

                  <h3>{card.value}</h3>
                </div>

                <div className="card-icon">
                  {card.icon}
                </div>

              </div>

            </div>

          </div>

        </div>

      ))}

    </div>
  );
}

export default DashboardCards;