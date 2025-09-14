import React from "react";
import { NavLink, useNavigate } from "react-router-dom";
import {
  Home,
  Users,
  Info,
  LogOut,
  LayoutDashboard,
} from "lucide-react";

function Sidebar({ onSignOut }) {
  const navigate = useNavigate();

  const handleLogout = () => {
    onSignOut();
    navigate("/"); // back to AuthPage
  };

  return (
    <div className="fixed left-0 top-0 h-full w-56 bg-gray-900 text-white flex flex-col justify-between p-4">
      <div>
        <h2 className="text-xl font-bold mb-6">HackMate</h2>
        <nav className="flex flex-col gap-3">
          <NavLink
            to="/hackmate"
            className={({ isActive }) =>
              `flex items-center gap-2 p-2 rounded hover:bg-gray-700 ${
                isActive ? "bg-gray-800 font-semibold" : ""
              }`
            }
          >
            <LayoutDashboard size={18} /> Dashboard
          </NavLink>
          <NavLink
            to="/features"
            className={({ isActive }) =>
              `flex items-center gap-2 p-2 rounded hover:bg-gray-700 ${
                isActive ? "bg-gray-800 font-semibold" : ""
              }`
            }
          >
            <Users size={18} /> Features
          </NavLink>
          <NavLink
            to="/about"
            className={({ isActive }) =>
              `flex items-center gap-2 p-2 rounded hover:bg-gray-700 ${
                isActive ? "bg-gray-800 font-semibold" : ""
              }`
            }
          >
            <Info size={18} /> About
          </NavLink>
        </nav>
      </div>

      {/* Sign Out at bottom */}
      <button
        onClick={handleLogout}
        className="flex items-center gap-2 p-2 rounded hover:bg-red-600 bg-red-500 mt-6"
      >
        <LogOut size={18} /> Sign Out
      </button>
    </div>
  );
}

export default Sidebar;
