import { NavLink } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const navItems = [
  { label: "Dashboard", path: "/" },
  { label: "Vehicles", path: "/vehicles" },
  { label: "Trips", path: "/trips" },
  { label: "Maintenance", path: "/maintenance" },
  { label: "Reports", path: "/reports" },
];

export default function Navbar() {
  const { user, logout } = useAuth();

  return (
    <nav className="bg-blue-700 text-white shadow-lg">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between h-14">
          <span className="font-bold text-lg">SwiftWheels FMS</span>
          <div className="flex items-center gap-4">
            {navItems.map((item) => (
              <NavLink key={item.path} to={item.path} end={item.path === "/"}
                className={({ isActive }) =>
                  `px-3 py-1 rounded text-sm ${isActive ? "bg-blue-900" : "hover:bg-blue-600"}`
                }>
                {item.label}
              </NavLink>
            ))}
            <span className="text-sm ml-4">Hi, {user}</span>
            <button onClick={logout} className="bg-red-600 px-3 py-1 rounded text-sm hover:bg-red-700">
              Logout
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}
