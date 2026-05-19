import { FaUsers, FaChartBar } from "react-icons/fa";

import { Link } from "react-router-dom";

const Sidebar = () => {
  return (
    <div className="w-64 bg-gray-950 h-screen p-6">

      <h1 className="text-3xl font-bold text-cyan-400 mb-10">
        Mini CRM
      </h1>

      <div className="space-y-6">

        <Link
          to="/"
          className="flex items-center gap-4 text-white hover:text-cyan-400 cursor-pointer"
        >
          <FaChartBar />
          <span>Dashboard</span>
        </Link>

        <Link
          to="/leads"
          className="flex items-center gap-4 text-white hover:text-cyan-400 cursor-pointer"
        >
          <FaUsers />
          <span>Leads</span>
        </Link>

      </div>

    </div>
  );
};

export default Sidebar;