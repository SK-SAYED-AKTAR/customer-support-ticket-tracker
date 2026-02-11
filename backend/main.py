from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from datetime import datetime, timezone
from uuid import uuid4

from models import (
    Ticket,
    TicketCreate,
    TicketUpdate,
    Status,
    ALLOWED_TRANSITIONS,
)

app = FastAPI(title="Support Ticket Tracker API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_methods=["*"],
    allow_headers=["*"],
)

# In-memory data store
tickets: dict[str, Ticket] = {}


@app.post("/api/tickets", response_model=Ticket, status_code=201)
def create_ticket(payload: TicketCreate):
    ticket_id = f"TKT-{uuid4().hex[:8].upper()}"
    ticket = Ticket(
        id=ticket_id,
        customer_name=payload.customer_name,
        customer_email=payload.customer_email,
        subject=payload.subject,
        description=payload.description,
        priority=payload.priority,
        status=Status.OPEN,
        created_at=datetime.now(timezone.utc),
    )
    tickets[ticket_id] = ticket
    return ticket


@app.get("/api/tickets", response_model=list[Ticket])
def list_tickets():
    return list(tickets.values())


@app.patch("/api/tickets/{ticket_id}", response_model=Ticket)
def update_ticket_status(ticket_id: str, payload: TicketUpdate):
    ticket = tickets.get(ticket_id)
    if not ticket:
        raise HTTPException(status_code=404, detail="Ticket not found")

    current = ticket.status
    requested = payload.status

    if current == requested:
        return ticket

    allowed_next = ALLOWED_TRANSITIONS.get(current)
    if allowed_next != requested:
        raise HTTPException(
            status_code=400,
            detail=f"Invalid status transition: {current.value} → {requested.value}. "
            f"Allowed: {current.value} → {allowed_next.value if allowed_next else 'none (already resolved)'}",
        )

    ticket.status = requested
    return ticket
