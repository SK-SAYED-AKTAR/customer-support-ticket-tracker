# Customer Support Ticket Tracker (MVP)

A minimal internal tool for recording, viewing, and updating customer support tickets.

## Tech Stack

| Layer    | Technology            | Rationale                                                                 |
|----------|-----------------------|---------------------------------------------------------------------------|
| Frontend | Next.js               | App Router with TypeScript provides great DX and type safety              |
| Styling  | Tailwind CSS          | Utility-first CSS — fast to iterate, zero config for an MVP               |
| Backend  | FastAPI (Python)      | Lightweight, auto-generated OpenAPI docs, built-in validation via Pydantic |
| Data     | In-memory dictionary  | Simplest approach for MVP — no DB setup required                          |

## Project Structure

```
├── backend/
│   ├── main.py            # FastAPI app with all endpoints
│   ├── models.py          # Pydantic models and enums
│   └── requirements.txt
├── frontend/
│   ├── src/
│   │   ├── app/         # Next.js App Router pages
│   │   ├── components/    # TicketForm, TicketTable
│   │   └── lib/api.ts     # API client helpers
│   └── package.json
└── README.md
```

## Setup & Run Instructions

### Prerequisites

- Python 3.10+
- Node.js 18+
- npm

### Backend

```bash
cd backend
python -m venv venv
source venv/bin/activate   # Windows: venv\Scripts\activate
pip install -r requirements.txt
uvicorn main:app --reload
```

The API will be available at **http://localhost:8000**.
Interactive docs at **http://localhost:8000/docs**.

### Frontend

```bash
cd frontend
npm install
npm run dev
```

The UI will be available at **http://localhost:3000**.

## API Endpoints

| Method | Endpoint               | Description                |
|--------|------------------------|----------------------------|
| POST   | `/api/tickets`         | Create a new ticket        |
| GET    | `/api/tickets`         | List all tickets           |
| PATCH  | `/api/tickets/{id}`    | Update a ticket's status   |

### Status Transitions

```
OPEN  →  IN_PROGRESS  →  RESOLVED
```

Only forward transitions are allowed. The API returns a `400` error for invalid transitions.

## Tradeoffs Made (Due to Time Constraints)

- **In-memory storage**: Data is lost on server restart. Acceptable for an MVP demo.
- **No authentication**: The tool is intended as an internal app; auth was explicitly out of scope.
- **No search/filtering/pagination**: With a small ticket count, a flat list is sufficient.
- **Minimal error handling on the frontend**: Only basic error messages are shown.
- **No unit/integration tests**: Would be the first thing added with more time.

## What I Would Improve With Additional Time

1. **Persistent storage** — SQLite or PostgreSQL with SQLAlchemy/Prisma.
2. **Tests** — pytest for the backend, React Testing Library for the frontend.
3. **Search, filtering & pagination** — filter by status/priority, sort by date, paginate results.
4. **Ticket detail view** — click a row to see full description, customer info, and history.
5. **Comments & assignment** — let agents leave notes and assign tickets to team members.
6. **Authentication** — role-based access for agents vs. managers.

## AI Tools Usage

I used **Cursor** for this project. It helped mainly with generating repetitive boilerplate (form fields, table columns, Pydantic models, API client code) so I didn’t have to type everything by hand, and with making the UI look more modern and consistent. I also used it to draft this README so the structure and wording would look more professional. I still went through the code and adjusted things where needed—for example, the AI suggested `EmailStr` from Pydantic for the email field, but that needs an extra dependency, so I kept it as a plain `str` and relied on the frontend’s email input for validation to keep the MVP simple.
