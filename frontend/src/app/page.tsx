"use client";

import { useCallback, useEffect, useState } from "react";
import { fetchTickets, type Ticket } from "@/lib/api";
import TicketForm from "@/components/TicketForm";
import TicketTable from "@/components/TicketTable";

export default function Home() {
  const [tickets, setTickets] = useState<Ticket[]>([]);
  const [loading, setLoading] = useState(true);
  const openCount = tickets.filter((ticket) => ticket.status === "OPEN").length;
  const inProgressCount = tickets.filter(
    (ticket) => ticket.status === "IN_PROGRESS"
  ).length;
  const resolvedCount = tickets.filter(
    (ticket) => ticket.status === "RESOLVED"
  ).length;

  const loadTickets = useCallback(async () => {
    try {
      const data = await fetchTickets();
      setTickets(data);
    } catch {
      console.error("Failed to load tickets");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadTickets();
  }, [loadTickets]);

  return (
    <main className="relative isolate">
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute left-1/2 top-[-12rem] h-[32rem] w-[32rem] -translate-x-1/2 rounded-full bg-indigo-200/40 blur-3xl" />
        <div className="absolute right-[-8rem] top-[16rem] h-[26rem] w-[26rem] rounded-full bg-emerald-200/40 blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-4 pb-10 lg:pb-14 pt-5 space-y-10">
        <header className="space-y-4">
          <span className="inline-flex items-center rounded-full border border-slate-200 bg-white/70 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">
            Support Suite
          </span>
          <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <h1 className="text-3xl font-semibold text-slate-900 sm:text-4xl">
                Support Ticket Tracker
              </h1>
              <p className="mt-2 max-w-2xl text-base text-slate-600">
                Modernize your support flow with clean intake, smart triage, and
                full visibility into customer needs.
              </p>
            </div>
            <div className="flex items-center gap-4 text-sm text-slate-500">
              <span className="rounded-full border border-slate-200 bg-white/70 px-3 py-1">
                {tickets.length} total
              </span>
              <span className="rounded-full border border-slate-200 bg-white/70 px-3 py-1">
                {loading ? "Refreshing..." : "Live updates"}
              </span>
            </div>
          </div>
        </header>

        <section className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div className="rounded-2xl border border-slate-200/70 bg-white/80 px-5 py-4 shadow-sm">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">
              Open
            </p>
            <p className="mt-2 text-2xl font-semibold text-slate-900">
              {openCount}
            </p>
          </div>
          <div className="rounded-2xl border border-slate-200/70 bg-white/80 px-5 py-4 shadow-sm">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">
              In Progress
            </p>
            <p className="mt-2 text-2xl font-semibold text-slate-900">
              {inProgressCount}
            </p>
          </div>
          <div className="rounded-2xl border border-slate-200/70 bg-white/80 px-5 py-4 shadow-sm">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">
              Resolved
            </p>
            <p className="mt-2 text-2xl font-semibold text-slate-900">
              {resolvedCount}
            </p>
          </div>
        </section>

        <section className="grid grid-cols-1 gap-8 lg:grid-cols-[1.1fr_1.9fr]">
          <TicketForm onCreated={loadTickets} />

          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="text-lg font-semibold text-slate-900">
                  All Tickets
                </h2>
                <p className="text-sm text-slate-500">
                  Track updates and move tickets through the pipeline.
                </p>
              </div>
              <span className="text-sm text-slate-500">
                {tickets.length} ticket{tickets.length !== 1 && "s"}
              </span>
            </div>
            {loading ? (
              <div className="rounded-2xl border border-dashed border-slate-200 bg-white/70 p-8 text-sm text-slate-500">
                Loading tickets...
              </div>
            ) : (
              <TicketTable tickets={tickets} onUpdated={loadTickets} />
            )}
          </div>
        </section>
      </div>
    </main>
  );
}
