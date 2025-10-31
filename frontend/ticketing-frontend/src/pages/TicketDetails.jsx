

// import { useEffect, useState } from "react";
// import { useParams } from "react-router-dom";
// import api from "../api/axiosInstance";

// export default function TicketDetails() {
//   const { id } = useParams();
//   const [ticket, setTicket] = useState(null);
//   const [error, setError] = useState(null);

//   useEffect(() => {
//     const fetchTicket = async () => {
//       try {
//         const token = localStorage.getItem("token");
//         if (!token) {
//           setError("No token found — please login again.");
//           return;
//         }

//         const res = await api.get(`/tickets/${id}`, {
//           headers: { Authorization: `Bearer ${token}` },
//         });

//         console.log("✅ Ticket fetch success:", res.status, res.data);
//         setTicket(res.data);
//       } catch (err) {
//         console.error("❌ Ticket fetch error - full error object:", err);
//         console.error("err.response:", err.response);
//         console.error("err.response.status:", err.response?.status);
//         console.error("err.response.data:", err.response?.data);

//         if (err.response?.status === 401) {
//           setError("Unauthorized — please login again.");
//         } else if (err.response?.status === 404) {
//           setError("Ticket not found.");
//         } else if (err.response?.status >= 500) {
//           setError("Server error. Check backend logs.");
//         } else {
//           setError("Something went wrong. Please try again later.");
//         }
//       }
//     };

//     fetchTicket();
//   }, [id]);

//   if (error)
//     return (
//       <p className="p-6 text-red-500 font-medium bg-red-50 border border-red-200 rounded">
//         {error}
//       </p>
//     );

//   if (!ticket)
//     return (
//       <p className="p-6 text-gray-600 italic">Loading ticket details...</p>
//     );

//   return (
//     <div className="p-6 max-w-2xl mx-auto bg-white shadow-md rounded-2xl border border-gray-200">
//       <h2 className="text-2xl font-bold mb-2 text-blue-700">{ticket.title}</h2>
//       <p className="mb-4 text-gray-700">{ticket.issue_description}</p>

//       <div className="space-y-2 text-gray-800">
//         <p>
//           <strong>Status:</strong> {ticket.status}
//         </p>
//         <p>
//           <strong>Severity:</strong> {ticket.severity}
//         </p>
//         <p>
//           <strong>Priority:</strong> {ticket.priority}
//         </p>
//         <p>
//           <strong>Category:</strong> {ticket.issue_category}
//         </p>
//         <p>
//           <strong>Location:</strong> {ticket.location || "Not specified"}
//         </p>
//         <p>
//           <strong>Created At:</strong>{" "}
//           {new Date(ticket.created_at).toLocaleString()}
//         </p>
//       </div>
//     </div>
//   );
// }


import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../api/axiosInstance";
import { motion } from "framer-motion";

export default function TicketDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [ticket, setTicket] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchTicket = async () => {
      try {
        const token = localStorage.getItem("token");
        if (!token) {
          setError("No token found — please login again.");
          return;
        }

        const res = await api.get(`/tickets/${id}`, {
          headers: { Authorization: `Bearer ${token}` },
        });

        console.log("✅ Ticket fetch success:", res.status, res.data);
        setTicket(res.data);
      } catch (err) {
        console.error("❌ Ticket fetch error:", err);
        if (err.response?.status === 401) {
          setError("Unauthorized — please login again.");
        } else if (err.response?.status === 404) {
          setError("Ticket not found.");
        } else if (err.response?.status >= 500) {
          setError("Server error. Please check backend logs.");
        } else {
          setError("Something went wrong. Please try again later.");
        }
      }
    };

    fetchTicket();
  }, [id]);

  // 🎯 Status Badge Color Map
  const statusColors = {
    New: "bg-blue-100 text-blue-700",
    Assigned: "bg-yellow-100 text-yellow-700",
    "In Progress": "bg-indigo-100 text-indigo-700",
    OnHold: "bg-orange-100 text-orange-700",
    Resolved: "bg-green-100 text-green-700",
    Closed: "bg-gray-200 text-gray-700",
    Reopened: "bg-purple-100 text-purple-700",
  };

  if (error)
    return (
      <div className="flex justify-center items-center h-screen">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="p-6 text-red-600 font-medium bg-red-50 border border-red-200 rounded-lg shadow-sm"
        >
          {error}
        </motion.div>
      </div>
    );

  if (!ticket)
    return (
      <div className="flex justify-center items-center h-screen text-gray-600">
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="text-lg italic"
        >
          Loading ticket details...
        </motion.p>
      </div>
    );

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-green-50 p-6">
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="w-full max-w-2xl bg-white/70 backdrop-blur-md shadow-xl border border-gray-200 rounded-2xl p-8"
      >
        {/* Header */}
        <div className="flex justify-between items-start mb-6">
          <div>
            <h2 className="text-3xl font-semibold text-blue-700 mb-1">
              {ticket.title}
            </h2>
            <p className="text-gray-600">{ticket.issue_description}</p>
          </div>
          <span
            className={`px-3 py-1 text-sm font-semibold rounded-full ${
              statusColors[ticket.status] || "bg-gray-100 text-gray-700"
            }`}
          >
            {ticket.status}
          </span>
        </div>

        {/* Ticket Info Grid */}
        <div className="grid grid-cols-2 gap-y-3 gap-x-4 text-gray-800">
          <p>
            <strong>Severity:</strong>{" "}
            <span className="text-gray-700">{ticket.severity}</span>
          </p>
          <p>
            <strong>Priority:</strong>{" "}
            <span className="text-gray-700">{ticket.priority}</span>
          </p>
          <p>
            <strong>Category:</strong>{" "}
            <span className="text-gray-700">{ticket.issue_category}</span>
          </p>
          <p>
            <strong>Location:</strong>{" "}
            <span className="text-gray-700">
              {ticket.location || "Not specified"}
            </span>
          </p>
          <p>
            <strong>Created:</strong>{" "}
            <span className="text-gray-700">
              {new Date(ticket.created_at).toLocaleString()}
            </span>
          </p>
          <p>
            <strong>Updated:</strong>{" "}
            <span className="text-gray-700">
              {ticket.updated_at
                ? new Date(ticket.updated_at).toLocaleString()
                : "—"}
            </span>
          </p>
        </div>

        {/* Divider */}
        <hr className="my-6 border-gray-300" />

        {/* Footer / Action Buttons */}
        <div className="flex justify-end gap-3">
          <button
            onClick={() => navigate("/tickets")}
            className="px-4 py-2 rounded-lg border border-gray-300 text-gray-700 hover:bg-gray-100 transition"
          >
            Back
          </button>
          <button
            onClick={() => alert("Edit functionality coming soon!")}
            className="px-4 py-2 rounded-lg bg-blue-600 text-white hover:bg-blue-700 transition"
          >
            Edit Ticket
          </button>
        </div>
      </motion.div>\
      
    </div>

  );
}

