
// src/pages/FeedbackForm.jsx
import React, { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../api/axiosInstance";
import { useAuth } from "../api/auth";

function FeedbackForm() {
  const { id } = useParams();
  const [feedback, setFeedback] = useState("");
  const { user } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async () => {
    await fetch(`http://localhost:8000/feedback/${id}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${user.token}`,
      },
      body: JSON.stringify({ feedback }),
    });
    navigate("/tickets");
  };

  return (
    <div className="p-6">
      <h2 className="text-xl font-bold mb-4">Submit Feedback for Ticket #{id}</h2>
      <textarea value={feedback} onChange={(e) => setFeedback(e.target.value)} placeholder="Your feedback" className="border p-2 w-full h-32 mb-4" />
      <button onClick={handleSubmit} className="bg-green-500 text-white p-2 rounded">Submit</button>
    </div>
  );
}

export default FeedbackForm;
