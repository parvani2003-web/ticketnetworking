// src/components/Sidebar.jsx
import { Link } from "react-router-dom";
import { getUserRole } from "../api/auth";

export default function Sidebar() {
  const role = getUserRole();

  return (
    <aside className="w-60 bg-gray-100 h-screen p-4 shadow-md">
      <h2 className="text-lg font-semibold mb-4 text-blue-700">Menu</h2>
      <ul className="space-y-3">
        {role === "customer" && (
          <>
            <li><Link to="/tickets">My Tickets</Link></li>
            <li><Link to="/tickets/new">Create Ticket</Link></li>
          </>
        )}

        {(role === "agent" || role === "manager") && (
          <>
            <li><Link to="/dashboard">Dashboard</Link></li>
            <li><Link to="/tickets">All Tickets</Link></li>
          </>
        )}
      </ul>
    </aside>
  );
}
