import { useEffect, useState } from "react";
import TicketCard from "../components/TicketCard";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import api from "../api/axiosInstance";
import {useAuth } from "../api/auth";
import { getUserRole } from "../api/auth";



export default function TicketList() {
  const [tickets, setTickets] = useState([]);
  const [loading, setLoading] = useState(true);
  const role = getUserRole();

  useEffect(() => {
    const fetchTickets = async () => {
      try {
        let endpoint = "/tickets";
        if (role === "customer") endpoint = "/tickets/my";
        const res = await api.get(endpoint);
        setTickets(res.data);
      } catch (error) {
        console.error("Error fetching tickets:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchTickets();
  }, [role]);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen">
        <p className="text-gray-500 text-lg">Loading tickets...</p>
      </div>
    );
  }

  return (
    <div className="flex">
      <Sidebar />
      <div className="flex-1 bg-gray-50 min-h-screen">
        <Navbar />

        <div className="p-6">
          <h2 className="text-2xl font-semibold mb-4 text-gray-800">
            {role === "customer" ? "My Tickets" : "All Tickets"}
          </h2>

          {tickets.length === 0 ? (
            <p className="text-gray-500">No tickets found.</p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {tickets.map((t) => (
                <TicketCard key={t.ticket_id} ticket={t} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
