// src/pages/AssignTicket.js
import React, { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../api/axiosInstance";
import { useAuth } from "../api/auth";

function AssignTicket() {
  const { id } = useParams();
  const [engineerId, setEngineerId] = useState("");
  const { user } = useAuth();
  const navigate = useNavigate();

  const handleAssign = async () => {
    await fetch(`http://localhost:8000/tickets/${id}/assign?assigned_to=${engineerId}`, {
      method: "PATCH",
      headers: { Authorization: `Bearer ${user.token}` },
    });
    navigate("/tickets");
  };

  return (
    <div className="p-6">
      <h2 className="text-xl font-bold mb-4">Assign Ticket #{id}</h2>
      <input type="number" value={engineerId} onChange={(e) => setEngineerId(e.target.value)} placeholder="Engineer ID" className="border p-2 mb-4" />
      <button onClick={handleAssign} className="bg-blue-500 text-white p-2 rounded">Assign</button>
    </div>
  );
}

export default AssignTicket;
