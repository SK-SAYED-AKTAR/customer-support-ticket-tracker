"use client";

import { type Ticket, updateTicketStatus } from "@/lib/api";

interface Props {
  tickets: Ticket[];
  onUpdated: () => void;
}

const STATUS_COLORS: Record<Ticket["status"], string> = {
  OPEN: "bg-amber-50 text-amber-700 ring-amber-100",
  IN_PROGRESS: "bg-blue-50 text-blue-700 ring-blue-100",
  RESOLVED: "bg-emerald-50 text-emerald-700 ring-emerald-100",
};

const PRIORITY_COLORS: Record<Ticket["priority"], string> = {
  LOW: "bg-slate-100 text-slate-600 ring-slate-200",
  MEDIUM: "bg-orange-50 text-orange-700 ring-orange-100",
  HIGH: "bg-rose-50 text-rose-700 ring-rose-100",
};

const NEXT_STATUS: Partial<Record<Ticket["status"], Ticket["status"]>> = {
  OPEN: "IN_PROGRESS",
  IN_PROGRESS: "RESOLVED",
};

const STATUS_LABEL: Record<Ticket["status"], string> = {
  OPEN: "Open",
  IN_PROGRESS: "In Progress",
  RESOLVED: "Resolved",
};

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

export default function TicketTable({ tickets, onUpdated }: Props) {
  async function handleAdvance(ticket: Ticket) {
    const next = NEXT_STATUS[ticket.status];
    if (!next) return;
    try {
      await updateTicketStatus(ticket.id, next);
      onUpdated();
    } catch (err: unknown) {
      alert(err instanceof Error ? err.message : "Update failed");
    }
  }

  if (tickets.length === 0) {
    return (
      <div className="rounded-2xl border border-dashed border-slate-200 bg-white/70 p-8 text-center text-sm text-slate-500">
        No tickets yet. Create one above to get started.
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-2xl border border-slate-200/70 bg-white/90 shadow-sm">
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-slate-200/70 bg-slate-50/80 text-left text-xs font-semibold uppercase tracking-[0.18em] text-slate-400">
            <th className="px-4 py-3">Ticket</th>
            <th className="px-4 py-3">Customer</th>
            <th className="px-4 py-3">Priority</th>
            <th className="px-4 py-3">Status</th>
            <th className="px-4 py-3">Created</th>
            <th className="px-4 py-3 text-right">Action</th>
          </tr>
        </thead>
        <tbody>
          {tickets.map((t) => (
            <tr
              key={t.id}
              className="border-b border-slate-100/70 text-slate-600 last:border-b-0 hover:bg-slate-50/70"
            >
              <td className="px-4 py-4">
                <div className="text-sm font-semibold text-slate-900">
                  {t.subject}
                </div>
                <div className="mt-1 font-mono text-xs text-slate-400">
                  {t.id}
                </div>
              </td>
              <td className="px-4 py-4">
                <div className="text-sm text-slate-700">{t.customer_name}</div>
                <div className="mt-1 text-xs text-slate-400">
                  {t.customer_email}
                </div>
              </td>
              <td className="px-4 py-3">
                <span
                  className={`inline-flex items-center rounded-full px-2.5 py-1 text-xs font-semibold ring-1 ring-inset ${PRIORITY_COLORS[t.priority]}`}
                >
                  {t.priority}
                </span>
              </td>
              <td className="px-4 py-3">
                <span
                  className={`inline-flex items-center rounded-full px-2.5 py-1 text-xs font-semibold ring-1 ring-inset ${STATUS_COLORS[t.status]}`}
                >
                  {STATUS_LABEL[t.status]}
                </span>
              </td>
              <td className="px-4 py-3 text-xs text-slate-500">
                {formatDate(t.created_at)}
              </td>
              <td className="px-4 py-3 text-right">
                {NEXT_STATUS[t.status] ? (
                  <button
                    onClick={() => handleAdvance(t)}
                    className="cursor-pointer inline-flex items-center justify-center rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-semibold text-slate-700 shadow-sm transition hover:border-slate-300 hover:bg-slate-50"
                  >
                    Mark {STATUS_LABEL[NEXT_STATUS[t.status]!]}
                  </button>
                ) : (
                  <span className="text-xs text-slate-400">Done</span>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
