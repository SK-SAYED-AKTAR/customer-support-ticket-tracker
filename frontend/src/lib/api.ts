const API_BASE = "http://localhost:8000";

export interface Ticket {
  id: string;
  customer_name: string;
  customer_email: string;
  subject: string;
  description: string;
  priority: "LOW" | "MEDIUM" | "HIGH";
  status: "OPEN" | "IN_PROGRESS" | "RESOLVED";
  created_at: string;
}

export interface CreateTicketPayload {
  customer_name: string;
  customer_email: string;
  subject: string;
  description: string;
  priority: "LOW" | "MEDIUM" | "HIGH";
}

export async function fetchTickets(): Promise<Ticket[]> {
  const res = await fetch(`${API_BASE}/api/tickets`);
  if (!res.ok) throw new Error("Failed to fetch tickets");
  return res.json();
}

export async function createTicket(
  payload: CreateTicketPayload
): Promise<Ticket> {
  const res = await fetch(`${API_BASE}/api/tickets`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.detail || "Failed to create ticket");
  }
  return res.json();
}

export async function updateTicketStatus(
  ticketId: string,
  status: Ticket["status"]
): Promise<Ticket> {
  const res = await fetch(`${API_BASE}/api/tickets/${ticketId}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ status }),
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.detail || "Failed to update ticket");
  }
  return res.json();
}
