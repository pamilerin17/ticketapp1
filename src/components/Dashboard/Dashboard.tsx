import { useState } from "react";
import { useNavigate } from "react-router-dom";

interface Ticket {
  id: number;
  title: string;
  description: string;
  status: "open" | "in_progress" | "closed";
}

export default function Dashboard() {
  const navigate = useNavigate();

  const [tickets] = useState<Ticket[]>(() => {
    const saved = localStorage.getItem("ticketapp_tickets");
    return saved ? (JSON.parse(saved) as Ticket[]) : [];
  });

  const totalTickets = tickets.length;
  const openTickets = tickets.filter((t) => t.status === "open").length;
  const inProgressTickets = tickets.filter((t) => t.status === "in_progress").length;
  const closedTickets = tickets.filter((t) => t.status === "closed").length;

  const handleLogout = () => {
    // Clear any user-related data from localStorage
    localStorage.removeItem("ticketapp_user");
    localStorage.removeItem("ticketapp_auth");
    
    // Alternatively, if you want to clear everything:
    // localStorage.clear();
    
    // Navigate to login page or home page
    navigate("/login"); // or navigate("/");
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <header className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold text-gray-800">🎟️ Ticket Dashboard</h1>
          <div className="flex gap-3">
            <button
              onClick={() => navigate("/tickets")}
              className="bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700 transition"
            >
              Manage Tickets
            </button>
            <button
              onClick={handleLogout}
              className="bg-gray-600 text-white px-5 py-2 rounded-lg hover:bg-gray-700 transition cursor-pointer"
            >
              Logout
            </button>
          </div>
        </header>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="bg-white p-6 rounded-2xl shadow text-center">
            <h2 className="text-gray-500">Total Tickets</h2>
            <p className="text-3xl font-bold text-gray-800">{totalTickets}</p>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow text-center">
            <h2 className="text-gray-500">Open</h2>
            <p className="text-3xl font-bold text-blue-600">{openTickets}</p>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow text-center">
            <h2 className="text-gray-500">In Progress</h2>
            <p className="text-3xl font-bold text-yellow-500">{inProgressTickets}</p>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow text-center">
            <h2 className="text-gray-500">Closed</h2>
            <p className="text-3xl font-bold text-green-600">{closedTickets}</p>
          </div>
        </div>

        {/* Ticket Preview Table */}
        <div className="mt-10 bg-white rounded-2xl shadow p-6">
          <h2 className="text-xl font-semibold text-gray-800 mb-4">Recent Tickets</h2>

          {tickets.length === 0 ? (
            <p className="text-gray-500 text-center py-6">No tickets found.</p>
          ) : (
            <table className="w-full border-collapse">
              <thead>
                <tr className="bg-gray-100 text-left text-sm text-gray-600">
                  <th className="p-3">ID</th>
                  <th className="p-3">Title</th>
                  <th className="p-3">Status</th>
                </tr>
              </thead>
              <tbody>
                {tickets.slice(0, 5).map((ticket) => (
                  <tr key={ticket.id} className="border-t">
                    <td className="p-3">{ticket.id}</td>
                    <td className="p-3">{ticket.title}</td>
                    <td className="p-3 capitalize">{ticket.status.replace("_", " ")}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  );
}