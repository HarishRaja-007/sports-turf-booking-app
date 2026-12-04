# TurfBook — Sports Turf & Court Booking App

A production-grade, mobile-first React web application for discovering and booking **Football turfs**, **Badminton courts**, and **Cricket practice nets** on an hourly basis (billed in `₹`). Built with clean separation of concerns, real-time slot availability checks, double-booking race-condition protection, and persistent booking management.

---

## Live Demo & Screenshots

- **Live Demo:** `[Add deployed Vercel / Netlify URL here]`

| Browse Venues | Multi-Step Slot Booking | My Bookings & Cancellation |
| :---: | :---: | :---: |
| ![Browse Courts Screenshot](docs/screenshots/browse-courts.png) | ![Booking Flow Screenshot](docs/screenshots/booking-flow.png) | ![My Bookings Screenshot](docs/screenshots/my-bookings.png) |

*(Replace placeholders above with screenshots from your local or deployed build.)*

---

## Key Features

- **Sport-Filtered Venue Catalog:** Browse 6 realistic venues across Football, Badminton, and Cricket with category filter pills (`All`, `Football`, `Badminton`, `Cricket`), surface details, location, and hourly `₹` pricing.
- **7-Day Rolling Date Picker:** Horizontal scrollable date selector starting from today using ISO `YYYY-MM-DD` keys.
- **Live Hourly Slot Grid (`06:00 AM – 10:00 PM`):** Fetches booked slots per court and date, automatically disabling past hours for today and already-booked slots.
- **Multi-Step Booking Flow with Sticky Summary:**
  - **Step 1:** Select date and 1-hour time slot with a live sticky summary card.
  - **Step 2:** Player/team contact form with inline validation (name, email, 10-digit mobile number, optional notes).
  - **Step 3:** Confirmation screen displaying a unique reference ID (`TRF-XXXX`) and quick navigation.
- **Double-Booking Prevention:** Re-verifies slot availability against `localStorage` right before persisting a booking, preventing concurrent/stale-tab double bookings.
- **Booking History & Instant Cancellation:** View all bookings sorted newest-first on `/my-bookings` with status badges (`CONFIRMED` / `CANCELLED`) and an inline confirmation cancel flow that immediately frees the slot.
- **Polished UX States:** Loading skeletons, async spinners, inline validation, and reusable empty/error/404 states.

---

## Tech Stack

- **Frontend:** React 19, Vite 8, React Router DOM v7
- **Styling:** Tailwind CSS v4 (`@tailwindcss/vite`)
- **Date & Time:** `date-fns` v4
- **Icons:** `lucide-react`
- **Linting:** `oxlint`

---

## Architectural Decisions

### 1. Feature-Based Folder Structure (`src/features/`)
Instead of dumping every component into a single flat `src/components/` directory, the codebase separates **domain features** from **shared UI primitives**:
- `src/components/` — Purely reusable UI building blocks (`Navbar`, `Button`, `Loader`, `EmptyState`).
- `src/features/courts/` — Catalog discovery (`CourtCard`, `CourtList`).
- `src/features/booking/` — Booking workflow (`DatePicker`, `TimeSlotGrid`, `BookingForm`, `BookingSummary`).
- `src/pages/` — Route-level orchestrators (`HomePage`, `BookingPage`, `MyBookingsPage`).
- `src/services/` & `src/utils/` & `src/data/` — Business logic, date utilities, and mock persistence decoupled from React components.

This makes it straightforward to scale or swap out individual features without tangling unrelated UI code.

### 2. `date-fns` Over Raw `Date` Math
Manual `Date` arithmetic (adding `86400000` ms or mutating `Date` objects in place) is a common source of off-by-one bugs across Daylight Saving Time and month boundaries. Using `date-fns` (`startOfDay`, `addDays`, `format`, `parseISO`, `isToday`, `isBefore`) keeps calendar math immutable, declarative, and easy to reason about.

### 3. Simulated Async `localStorage` Persistence
All reads and writes in `src/services/mockApi.js` are wrapped with a `delay(500)` helper to mimic real REST API latency. Because components already handle loading skeletons, disabled submit buttons, and error banners, migrating to a real Node/Express or Supabase backend later only requires replacing the functions inside `src/services/mockApi.js`—zero UI rewrites needed.

---

## Local Setup & Installation

```bash
# 1. Clone the repository
git clone <your-repo-url>
cd codemagen

# 2. Install dependencies
npm install

# 3. Start the development server
npm run dev
```

### Available Scripts

| Command | Description |
| :--- | :--- |
| `npm run dev` | Starts the Vite dev server (default `http://localhost:5173`) |
| `npm run build` | Builds the production bundle into `dist/` |
| `npm run preview` | Previews the production build locally |
| `npm run lint` | Runs `oxlint` across `src/` |
