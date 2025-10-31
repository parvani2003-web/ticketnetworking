
// import React from "react";
import { Link } from "react-router-dom";
import api from "../api/axiosInstance";
import { useAuth } from "../api/auth";

// src/pages/Dashboard.jsx
import React, { useEffect, useState } from "react";
import { fetchTickets, assignTicket } from "../api/axiosInstance";

const Dashboard = () => {
  const [tickets, setTickets] = useState([]);
  const [locationFilter, setLocationFilter] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [engineerId, setEngineerId] = useState("");
  const [engineers, setEngineers] = useState([]);

  // Fetch all tickets
  const loadTickets = async () => {
    const data = await fetchTickets({
      location: locationFilter,
      status: statusFilter,
    });
    setTickets(data);
  };

  // Fetch engineers for dropdown
  const loadEngineers = async () => {
    const res = await api.get("/users?role=engineer");
    setEngineers(res.data);
  };

  // Assign ticket
  const handleAssign = async (ticketId) => {
    await assignTicket(ticketId, engineerId);
    await loadTickets(); // refresh
  };

  useEffect(() => {
    loadTickets();
    loadEngineers();
  }, [locationFilter, statusFilter]);

  return (
    <div>
      <h2>🎫 Ticket Dashboard</h2>

      {/* Filters */}
      <div style={{ marginBottom: 20 }}>
        <select onChange={(e) => setLocationFilter(e.target.value)}>
          <option value="">All Locations</option>
          <option value="Delhi">Delhi</option>
          <option value="Mumbai">Mumbai</option>
        </select>

        <select onChange={(e) => setStatusFilter(e.target.value)}>
          <option value="">All Statuses</option>
          <option value="New">New</option>
          <option value="In Progress">In Progress</option>
          <option value="Resolved">Resolved</option>
          <option value="Reopened">Reopened</option>
        </select>
      </div>

      {/* Ticket List */}
      <table border="1" cellPadding="6">
        <thead>
          <tr>
            <th>ID</th>
            <th>Title</th>
            <th>Location</th>
            <th>Status</th>
            <th>Assign Engineer</th>
          </tr>
        </thead>
        <tbody>
          {tickets.map((t) => (
            <tr key={t.id}>
              <td>{t.id}</td>
              <td>{t.title}</td>
              <td>{t.location}</td>
              <td>{t.status}</td>
              <td>
                <select
                  onChange={(e) => setEngineerId(e.target.value)}
                  defaultValue=""
                >
                  <option value="" disabled>
                    Select Engineer
                  </option>
                  {engineers.map((eng) => (
                    <option key={eng.id} value={eng.id}>
                      {eng.name}
                    </option>
                  ))}
                </select>
                <button onClick={() => handleAssign(t.id)}>Assign</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Dashboard;

// function TicketsDashboard() {
//   const [tickets, setTickets] = useState([]);
//   const [filters, setFilters] = useState({ location: "", status: "" });
//   const [loading, setLoading] = useState(false);
//   const [engineerId, setEngineerId] = useState("");

//   const fetchTickets = async () => {
//     setLoading(true);
//     const data = await getTickets(filters);
//     setTickets(data);
//     setLoading(false);
//   };

//   useEffect(() => {
//     fetchTickets();
//   }, [filters]);

//   const handleAssign = async (ticketId) => {
//     if (!engineerId) return alert("Select engineer ID first!");
//     await assignTicket(ticketId, engineerId);
//     fetchTickets();
//   };

//   return (
//     <div className="p-4">
//       <h1 className="text-2xl font-semibold mb-4">Tickets Dashboard</h1>

//       {/* Filters */}
//       <div className="flex gap-3 mb-4">
//         <input
//           placeholder="Filter by location"
//           value={filters.location}
//           onChange={(e) => setFilters({ ...filters, location: e.target.value })}
//           className="border rounded px-2 py-1"
//         />
//         <select
//           value={filters.status}
//           onChange={(e) => setFilters({ ...filters, status: e.target.value })}
//           className="border rounded px-2 py-1"
//         >
//           <option value="">All Status</option>
//           <option value="New">New</option>
//           <option value="In Progress">In Progress</option>
//           <option value="Resolved">Resolved</option>
//           <option value="Reopened">Reopened</option>
//         </select>
//         <button
//           onClick={fetchTickets}
//           className="bg-blue-600 text-white px-3 py-1 rounded"
//         >
//           Apply
//         </button>
//       </div>

//       {/* Assign Section */}
//       <div className="mb-4">
//         <input
//           placeholder="Engineer ID"
//           value={engineerId}
//           onChange={(e) => setEngineerId(e.target.value)}
//           className="border rounded px-2 py-1 mr-2"
//         />
//       </div>

//       {/* Ticket Table */}
//       {loading ? (
//         <p>Loading...</p>
//       ) : (
//         <table className="w-full border">
//           <thead className="bg-gray-100">
//             <tr>
//               <th className="p-2 border">ID</th>
//               <th className="p-2 border">Title</th>
//               <th className="p-2 border">Location</th>
//               <th className="p-2 border">Status</th>
//               <th className="p-2 border">Assigned To</th>
//               <th className="p-2 border">Actions</th>
//             </tr>
//           </thead>
//           <tbody>
//             {tickets.map((t) => (
//               <tr key={t.id}>
//                 <td className="border p-2">{t.id}</td>
//                 <td className="border p-2">{t.title}</td>
//                 <td className="border p-2">{t.location}</td>
//                 <td className="border p-2">{t.status}</td>
//                 <td className="border p-2">{t.assigned_to_id || "Unassigned"}</td>
//                 <td className="border p-2">
//                   <button
//                     onClick={() => handleAssign(t.id)}
//                     className="bg-green-600 text-white px-2 py-1 rounded"
//                   >
//                     Assign
//                   </button>
//                 </td>
//               </tr>
//             ))}
//           </tbody>
//         </table>
//       )}
//     </div>
//   );
// }

// export default TicketsDashboard;
