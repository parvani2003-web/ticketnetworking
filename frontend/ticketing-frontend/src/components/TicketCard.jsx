// src/components/TicketCard.jsx
import { Link } from "react-router-dom";

export default function TicketCard({ ticket }) {
  return (
    <div className="border rounded-lg p-4 shadow-sm bg-white hover:shadow-md transition">
      <h3 className="text-lg font-semibold text-blue-600">{ticket.title}</h3>
      <p className="text-gray-600">{ticket.issue_description}</p>

      <div className="flex justify-between mt-3 text-sm">
        <span>Status: <strong>{ticket.status}</strong></span>
        <span>Priority: <strong>{ticket.priority}</strong></span>
      </div>

      <Link
        to={`/tickets/${ticket.ticket_id}`}
        className="mt-3 inline-block text-blue-500 hover:underline text-sm"
      >
        View Details →
      </Link>
    </div>
  );
}
