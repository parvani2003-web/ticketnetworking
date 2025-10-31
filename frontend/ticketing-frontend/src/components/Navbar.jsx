// src/components/Navbar.jsx
import { Link } from "react-router-dom";
import { getUserRole, clearToken } from "../api/auth";

export default function Navbar() {
  const role = getUserRole();

  const handleLogout = () => {
    clearToken();
    window.location.href = "/";
  };

  return (
    <nav className="bg-blue-600 text-white px-4 py-3 flex justify-between items-center shadow-md">
      <h1 className="text-xl font-semibold">Ticket Network</h1>

      <div className="flex gap-4 items-center">
        {role === "customer" && (
          <>
            <Link to="/tickets">My Tickets</Link>
            <Link to="/tickets/new">Create Ticket</Link>
          </>
        )}

        {(role === "agent" || role === "manager") && (
          <>
            <Link to="/dashboard">Dashboard</Link>
            <Link to="/tickets">All Tickets</Link>
          </>
        )}

        <button
          onClick={handleLogout}
          className="bg-red-500 hover:bg-red-600 px-3 py-1 rounded-md"
        >
          Logout
        </button>
      </div>
    </nav>
  );
}
