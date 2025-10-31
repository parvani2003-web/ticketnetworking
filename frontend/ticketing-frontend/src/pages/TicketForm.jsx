import { useState } from "react";
import api from "../api/axiosInstance";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";

export default function TicketForm() {
  const [form, setForm] = useState({
    title: "",
    issue_description: "",
    issue_category_name: "",
    severity: "",
    priority: "",
    preferred_time: "",
    location: "", // ✅ Added location field
  });

  const [loading, setLoading] = useState(false);
  const [aiSuggestion, setAiSuggestion] = useState(null);
  const [notification, setNotification] = useState("");

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  // ✨ Auto Categorization
  const handleAutoCategorize = async () => {
    if (!form.issue_description.trim()) {
      alert("Please enter an issue description first.");
      return;
    }
    setLoading(true);
    try {
      const desc = form.issue_description.toLowerCase();
      let category = "General";
      let severity = "Low";

      if (desc.includes("network") || desc.includes("wifi")) {
        category = "Connectivity";
        severity = "High";
      } else if (desc.includes("vpn")) {
        category = "VPN Issues";
        severity = "Medium";
      } else if (desc.includes("dns")) {
        category = "DNS Issues";
        severity = "Medium";
      } else if (desc.includes("firewall")) {
        category = "Firewall";
        severity = "High";
      } else if (desc.includes("router") || desc.includes("switch")) {
        category = "Router/Switch";
        severity = "Medium";
      } else if (desc.includes("latency") || desc.includes("packet")) {
        category = "Latency/Packet Loss";
        severity = "High";
      } else if (desc.includes("ip conflict")) {
        category = "IP Conflict";
        severity = "High";
      }

      setAiSuggestion({ category, severity });
      setForm({
        ...form,
        issue_category_name: category,
        severity,
      });
    } catch {
      alert("AI categorization failed");
    } finally {
      setLoading(false);
    }
  };

  // ✅ Detect user location
  const handleDetectLocation = () => {
    if (!navigator.geolocation) {
      alert("Geolocation not supported by your browser.");
      return;
    }

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const { latitude, longitude } = position.coords;
        try {
          const res = await fetch(
            `https://nominatim.openstreetmap.org/reverse?format=json&lat=${latitude}&lon=${longitude}`
          );
          const data = await res.json();
          const address = data.display_name || `${latitude}, ${longitude}`;
          setForm((prev) => ({ ...prev, location: address }));
        } catch {
          setForm((prev) => ({
            ...prev,
            location: `${latitude}, ${longitude}`,
          }));
        }
      },
      (error) => {
        console.error("Location error:", error);
        alert("Unable to get your location.");
      }
    );
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await api.post("/tickets", form);
      const ticketId = res.data.ticket_id || Math.floor(Math.random() * 1000);

      setNotification(`✅ Ticket #${ticketId} created successfully!`);
      setForm({
        title: "",
        issue_description: "",
        issue_category_name: "",
        severity: "",
        priority: "",
        preferred_time: "",
        location: "",
      });
      setAiSuggestion(null);
    } catch (err) {
      alert("Error creating ticket. Please try again.");
      console.error("Create ticket error:", err.response?.data || err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex">
      <Sidebar />
      <div className="flex-1 bg-gray-50 min-h-screen">
        <Navbar />

        <div className="max-w-2xl mx-auto p-6">
          <h2 className="text-2xl font-bold mb-4 text-gray-800">
            🎫 Create Support Ticket
          </h2>

          <form
            onSubmit={handleSubmit}
            className="space-y-6 bg-white shadow-md p-6 rounded-2xl border border-gray-200"
          >
            {/* Title */}
            <div>
              <label className="block text-gray-700 font-medium mb-1">Title</label>
              <input
                name="title"
                placeholder="Title"
                value={form.title}
                onChange={handleChange}
                className="border border-gray-300 p-2 rounded w-full focus:ring-2 focus:ring-blue-400"
                required
              />
            </div>

            {/* Description */}
            <div>
              <label className="block text-gray-700 font-medium mb-1">
                Issue Description
              </label>
              <textarea
                name="issue_description"
                placeholder="Describe your issue..."
                value={form.issue_description}
                onChange={handleChange}
                className="border border-gray-300 p-2 rounded w-full h-28 focus:ring-2 focus:ring-blue-400"
                required
              />
            </div>

            {/* Issue Category + Auto Categorize */}
            <div className="grid grid-cols-3 gap-3 items-end">
              <div className="col-span-2">
                <label
                  htmlFor="issue_category_name"
                  className="text-gray-700 font-medium mb-1"
                >
                  Issue Category
                </label>
                <select
                  id="issue_category_name"
                  name="issue_category_name"
                  value={form.issue_category_name}
                  onChange={handleChange}
                  className="border border-gray-300 p-2 rounded w-full focus:ring-2 focus:ring-purple-400"
                  required
                >
                  <option value="">Select Category</option>
                  <option value="Connectivity">Connectivity</option>
                  <option value="VPN Issues">VPN Issues</option>
                  <option value="DNS Issues">DNS Issues</option>
                  <option value="Firewall">Firewall</option>
                  <option value="Router/Switch">Router/Switch</option>
                  <option value="Latency/Packet Loss">Latency/Packet Loss</option>
                  <option value="IP Conflict">IP Conflict</option>
                  <option value="General">General</option>
                </select>
              </div>

              <button
                type="button"
                onClick={handleAutoCategorize}
                disabled={loading}
                className="bg-purple-500 text-white px-4 py-2 rounded hover:bg-purple-600 focus:ring-2 focus:ring-purple-400"
              >
                {loading ? "Analyzing..." : "✨ Auto Categorize"}
              </button>
            </div>

            {aiSuggestion && (
              <p className="text-sm text-gray-600 italic">
                Suggested: <b>{aiSuggestion.category}</b> (Severity:{" "}
                <b>{aiSuggestion.severity}</b>)
              </p>
            )}

            {/* Severity + Priority */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="severity"
                  className="text-gray-700 font-medium mb-1"
                >
                  Severity
                </label>
                <select
                  id="severity"
                  name="severity"
                  value={form.severity}
                  onChange={handleChange}
                  className="border border-gray-300 p-2 rounded w-full focus:ring-2 focus:ring-blue-400"
                  required
                >
                  <option value="">Select Severity</option>
                  <option value="Low">Low</option>
                  <option value="Medium">Medium</option>
                  <option value="High">High</option>
                </select>
              </div>

              <div>
                <label
                  htmlFor="priority"
                  className="text-gray-700 font-medium mb-1"
                >
                  Priority
                </label>
                <select
                  id="priority"
                  name="priority"
                  value={form.priority}
                  onChange={handleChange}
                  className="border border-gray-300 p-2 rounded w-full focus:ring-2 focus:ring-blue-400"
                  required
                >
                  <option value="">Select Priority</option>
                  <option value="Low">Low</option>
                  <option value="Medium">Medium</option>
                  <option value="High">High</option>
                </select>
              </div>
            </div>

            {/* Preferred Contact Time */}
            <div>
              <label className="block text-gray-700 font-medium mb-1">
                Preferred Contact Time
              </label>
              <input
                name="preferred_time"
                placeholder="e.g. 10:00 AM"
                value={form.preferred_time}
                onChange={handleChange}
                className="border border-gray-300 p-2 rounded w-full focus:ring-2 focus:ring-blue-400"
              />
            </div>

            {/* ✅ Location Input */}
            <div>
              <label className="block text-gray-700 font-medium mb-1">
                Location
              </label>
              <div className="flex gap-2">
                <input
                  name="location"
                  placeholder="Enter or detect your location"
                  value={form.location}
                  onChange={handleChange}
                  className="border border-gray-300 p-2 rounded w-full focus:ring-2 focus:ring-blue-400"
                  required
                />
                <button
                  type="button"
                  onClick={handleDetectLocation}
                  className="bg-green-500 text-white px-3 py-2 rounded hover:bg-green-600"
                >
                  📍 Use My Location
                </button>
              </div>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={loading}
              className="bg-blue-500 text-white px-6 py-2 rounded hover:bg-blue-600 w-full focus:ring-2 focus:ring-blue-400"
            >
              {loading ? "Submitting..." : "Submit Ticket"}
            </button>
          </form>

          {/* Notification */}
          {notification && (
            <div className="mt-4 bg-green-100 text-green-700 p-3 rounded border border-green-300">
              {notification}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
