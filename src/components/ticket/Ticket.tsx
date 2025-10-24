import { useState, useEffect } from "react";
import Toast from "../Toast/Toast";

interface Ticket {
  id: number;
  title: string;
  status: "open" | "in_progress" | "closed";
  description?: string;
}

export default function Tickets() {
 const [tickets, setTickets] = useState<Ticket[]>(() => {
  const saved = localStorage.getItem("ticketapp_tickets");
  return saved ? (JSON.parse(saved) as Ticket[]) : [];
});

  const [form, setForm] = useState<Partial<Ticket>>({
    title: "",
    status: "open",
    description: "",
  });

  const [editingId, setEditingId] = useState<number | null>(null);
  const [toast, setToast] = useState<{ message: string; type: "success" | "error" } | null>(null);

  // Save to localStorage whenever tickets change
  useEffect(() => {
    localStorage.setItem("ticketapp_tickets", JSON.stringify(tickets));
  }, [tickets]);

  // Auto-hide toast
  useEffect(() => {
    if (toast) {
      const timer = setTimeout(() => setToast(null), 3000);
      return () => clearTimeout(timer);
    }
  }, [toast]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Validation
    if (!form.title?.trim()) {
      setToast({ message: "Title is required.", type: "error" });
      return;
    }
    if (!["open", "in_progress", "closed"].includes(form.status || "")) {
      setToast({ message: "Invalid status.", type: "error" });
      return;
    }

    if (editingId) {
      // Edit existing ticket
      setTickets((prev) =>
        prev.map((t) =>
          t.id === editingId ? { ...t, ...form } as Ticket : t
        )
      );
      setEditingId(null);
      setToast({ message: "Ticket updated successfully!", type: "success" });
    } else {
      // Create new ticket
      const newTicket: Ticket = {
        id: Date.now(),
        title: form.title || "",
        status: form.status as Ticket["status"],
        description: form.description || "",
      };
      setTickets((prev) => [...prev, newTicket]);
      setToast({ message: "Ticket created successfully!", type: "success" });
    }

    setForm({ title: "", status: "open", description: "" });
  };

  const handleEdit = (id: number) => {
    const ticket = tickets.find((t) => t.id === id);
    if (ticket) {
      setForm(ticket);
      setEditingId(id);
    }
  };

  const handleDelete = (id: number) => {
    if (confirm("Are you sure you want to delete this ticket?")) {
      setTickets((prev) => prev.filter((t) => t.id !== id));
      setToast({ message: "Ticket deleted successfully!", type: "success" });
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center p-6">
      <div className="bg-white w-full max-w-3xl p-6 rounded-2xl shadow-lg">
        <h2 className="text-2xl font-bold mb-4 text-center">
          {editingId ? "Edit Ticket" : "Create Ticket"}
        </h2>

        {/* Ticket Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="text"
            placeholder="Title"
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
            className="w-full p-3 border rounded-lg"
          />

          <select
            value={form.status}
            onChange={(e) =>
              setForm({
                ...form,
                status: e.target.value as Ticket["status"],
              })
            }
            className="w-full p-3 border rounded-lg"
          >
            <option value="open">Open</option>
            <option value="in_progress">In Progress</option>
            <option value="closed">Closed</option>
          </select>

          <textarea
            placeholder="Description (optional)"
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
            className="w-full p-3 border rounded-lg"
          />

          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700"
          >
            {editingId ? "Update Ticket" : "Create Ticket"}
          </button>
        </form>
      </div>

      {/* Tickets List */}
      <div className="mt-8 w-full max-w-3xl space-y-4">
        <h3 className="text-xl font-semibold">Your Tickets</h3>
        {tickets.length === 0 ? (
          <p className="text-gray-500 text-center">No tickets yet.</p>
        ) : (
          tickets.map((ticket) => (
            <div
              key={ticket.id}
              className="bg-white p-5 rounded-xl shadow-md flex flex-col sm:flex-row sm:items-center sm:justify-between"
            >
              <div>
                <h4 className="text-lg font-semibold">{ticket.title}</h4>
                <p className="text-gray-600">{ticket.description}</p>
                <span
                  className={`inline-block mt-2 px-3 py-1 rounded-full text-sm font-semibold ${
                    ticket.status === "open"
                      ? "bg-green-100 text-green-800"
                      : ticket.status === "in_progress"
                      ? "bg-amber-100 text-amber-800"
                      : "bg-gray-200 text-gray-800"
                  }`}
                >
                  {ticket.status.replace("_", " ")}
                </span>
              </div>

              <div className="mt-3 sm:mt-0 flex gap-3">
                <button
                  onClick={() => handleEdit(ticket.id)}
                  className="text-blue-600 hover:underline"
                >
                  Edit
                </button>
                <button
                  onClick={() => handleDelete(ticket.id)}
                  className="text-red-600 hover:underline"
                >
                  Delete
                </button>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Toast */}
      {toast && (
        <Toast
          message={toast.message}
          type={toast.type}
          onClose={() => setToast(null)}
        />
      )}
    </div>
  );
}
