"use client";

import { useState } from "react";
import { createTicket, type CreateTicketPayload } from "@/lib/api";

interface Props {
  onCreated: () => void;
}

const INITIAL: CreateTicketPayload = {
  customer_name: "",
  customer_email: "",
  subject: "",
  description: "",
  priority: "MEDIUM",
};

export default function TicketForm({ onCreated }: Props) {
  const [form, setForm] = useState<CreateTicketPayload>(INITIAL);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  function update(field: keyof CreateTicketPayload, value: string) {
    setForm((prev) => ({ ...prev, [field]: value }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      await createTicket(form);
      setForm(INITIAL);
      onCreated();
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setLoading(false);
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-5 rounded-2xl border border-slate-200/70 bg-white/80 shadow-sm backdrop-blur p-4"
    >
      <div>
        <h2 className="text-lg font-semibold text-slate-900">
          Create New Ticket
        </h2>
        <p className="text-sm text-slate-500">
          Capture the essentials so the team can respond fast.
        </p>
      </div>

      {error && (
        <p className="rounded-lg border border-red-100 bg-red-50 px-3 py-2 text-sm text-red-600">
          {error}
        </p>
      )}

      <div className="space-y-6">
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          <div className="space-y-2">
            <label className="block text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">
              Customer Name
            </label>
            <input
              type="text"
              required
              value={form.customer_name}
              onChange={(e) => update("customer_name", e.target.value)}
              className="w-full rounded-xl border border-slate-200 bg-white/70 px-4 py-2.5 text-sm text-slate-900 shadow-sm focus:border-indigo-300 focus:outline-none focus:ring-4 focus:ring-indigo-200/60"
              placeholder="John Doe"
            />
          </div>
          <div className="space-y-2">
            <label className="block text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">
              Customer Email
            </label>
            <input
              type="email"
              required
              value={form.customer_email}
              onChange={(e) => update("customer_email", e.target.value)}
              className="w-full rounded-xl border border-slate-200 bg-white/70 px-4 py-2.5 text-sm text-slate-900 shadow-sm focus:border-indigo-300 focus:outline-none focus:ring-4 focus:ring-indigo-200/60"
              placeholder="john@example.com"
            />
          </div>
        </div>

        <div className="space-y-2">
          <label className="block text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">
            Subject
          </label>
          <input
            type="text"
            required
            value={form.subject}
            onChange={(e) => update("subject", e.target.value)}
            className="w-full rounded-xl border border-slate-200 bg-white/70 px-4 py-2.5 text-sm text-slate-900 shadow-sm focus:border-indigo-300 focus:outline-none focus:ring-4 focus:ring-indigo-200/60"
            placeholder="Brief summary of the issue"
          />
        </div>

        <div className="space-y-2">
          <label className="block text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">
            Description
          </label>
          <textarea
            required
            rows={4}
            value={form.description}
            onChange={(e) => update("description", e.target.value)}
            className="w-full rounded-xl border border-slate-200 bg-white/70 px-4 py-3 text-sm text-slate-900 shadow-sm focus:border-indigo-300 focus:outline-none focus:ring-4 focus:ring-indigo-200/60"
            placeholder="Detailed description of the issue"
          />
        </div>

        <div className="space-y-2">
          <label className="block text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">
            Priority
          </label>
          <select
            value={form.priority}
            onChange={(e) => update("priority", e.target.value)}
            className="w-full rounded-xl border border-slate-200 bg-white/70 px-4 py-2.5 text-sm text-slate-900 shadow-sm focus:border-indigo-300 focus:outline-none focus:ring-4 focus:ring-indigo-200/60"
          >
            <option value="LOW">Low</option>
            <option value="MEDIUM">Medium</option>
            <option value="HIGH">High</option>
          </select>
        </div>
      </div>

      <button
        type="submit"
        disabled={loading}
        className="cursor-pointer inline-flex items-center justify-center rounded-xl bg-slate-900 px-6 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {loading ? "Creating..." : "Create Ticket"}
      </button>
    </form>
  );
}
