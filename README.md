# Customer Support Triage Dashboard — Frontend

This is the frontend part of the Customer Support Triage Dashboard — a lightweight internal tool that helps support leads quickly triage incoming customer messages.
## Links

- [Backend Repository](https://github.com/lowkkid/customer-support-backend)
- [Live Frontend](https://customer-support.lowkkid.dev/)
- [Live Swagger API](https://customer-support-backend.lowkkid.dev/swagger-ui/index.html#/)

## How to Run

```bash
# Clone the repository
git clone https://github.com/lowkkid/customer-support.git
cd customer-support

# Install dependencies
npm install

# Set the API base URL
# Create a .env file with:
VITE_API_URL=http://localhost:8080

# Start the development server
npm run dev
```

The app will be available at `http://localhost:5173`.

## Tech Stack

- **React 19** with React Router for SPA navigation
- **TanStack React Query** for server state management, caching, and automatic cache invalidation
- **Tailwind CSS** for styling
- **Recharts** for dashboard charts
- **Axios** as the HTTP client
- **Vite** as the build tool

## Features

### Dashboard

The dashboard provides a quick overview for a support lead starting their day:

- **Stat cards** showing the total number of unresolved tickets, plus breakdowns by category (Bug, Billing, Feature Request, General)
- **Urgency Meter** — a pie chart displaying the distribution of tickets by priority (Low / Medium / High) with an animated needle gauge indicating overall urgency
- Almost everything on the dashboard is **clickable** — clicking a stat card or a chart segment navigates to the tickets table with the corresponding filter already applied

### Tickets Table

- Paginated table displaying ticket ID, customer name, message snippet, date, priority, category, and status
- **Filtering** by Priority, Category, and Status (defaults to showing unresolved tickets)
- **Sorting** by Priority or Created Date (ascending / descending)
- Color-coded tags for category and status
- Visual indicators (icons) for high and medium priority tickets
- Full message text is only visible when opening an individual ticket — this keeps the table clean and scannable

### Ticket Detail

- Full ticket view with complete message body, customer name, priority, category, status, and date
- **Resolve** button to mark a ticket as resolved (only shown for unresolved tickets)
- Back button to return to the tickets list

## Design Decisions

- **No UI for creating messages.** This dashboard is an internal tool for support staff — customer messages come from the main product/website. Messages can be created directly via the [backend API](https://github.com/lowkkid/customer-support-backend).
- **Message snippets in the table, full text in detail view.** The table intentionally shows truncated messages to keep it scannable. The full message body is available when you click into a specific ticket.
- **URL-based filter/sort state.** All filters, sorting, and pagination are stored in URL search params, making filtered views shareable and bookmarkable.
- **Server-side filtering and pagination.** Filtering, sorting, and pagination are handled by the backend API, not on the client — this scales better with larger datasets.

## What I Would Improve With More Time

- **Pre-fetching for pagination** — pre-fetch the next and previous pages of tickets so that switching between pages feels instant
- **Separate archive for resolved tickets** — if the ticket volume grows, I would move resolved tickets into a dedicated "Archive" tab so the main Tickets view stays focused on actionable (unresolved) items. For this exercise, everything is in one place with a status filter for simplicity
- **Flexible dashboard filtering** — add the ability to toggle dashboard statistics between resolved, unresolved, or all tickets for deeper insight
- **Full-text search** across ticket messages and customer names
- **Bulk actions** — select multiple tickets and resolve or reassign them at once
- **Real-time updates** via WebSockets so the dashboard reflects new incoming tickets without a page refresh
