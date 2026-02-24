# MetroScoot Frontend Plan (Phased)

## Summary
Build the MetroScoot frontend as a state-driven web app with a fixed global layout, station-centric exploration, ride lifecycle UI, and receipts/auth pages. Integrate directly with the FastAPI backend. Use Zustand for global station/auth/ride state, React Query for data fetching, and localStorage for JWT and ride recovery.

---

## Phase 0 — Foundation & Contracts
**Goal:** Lock API contracts, state shapes, and shared primitives.

1. **API Contracts**
   - Confirm backend base URL (e.g., `http://localhost:8000`).
   - Wire API client wrappers for:
     - `GET /stations`
     - `GET /stations/{id}/scooters`
     - `GET /scooters/{id}`
     - `GET /scooters/search?id=...`
     - `POST /rides/unlock`
     - `GET /rides/current`
     - `POST /rides/{id}/pause|resume|end`
     - `GET /rides/receipts`, `GET /rides/summary`
     - `POST /auth/login|register`, `GET /auth/me`

2. **Global State (Zustand)**
   - `stationStore`: `selectedStationId`, `selectedStationName`
   - `authStore`: `token`, `user`, `isLoggedIn`
   - `rideStore`: `currentRide`, `isActive`, `isPaused`, `lastFetchedAt`
   - Persist `stationStore` and `authStore` to `localStorage`
   - Add `metroscoot.session` cache for ride recovery

3. **Shared UI**
   - Global layout with fixed Header + Footer + `<Outlet />`
   - Reusable: `Modal`, `Toast`, `Pill`, `SectionHeader`, `Panel`
   - Road/grid background pattern for Home/Explore map

**Deliverable:** App boots, routes exist, empty pages rendered with layout and state.

---

## Phase 1 — Global Layout + Auth
**Goal:** Header, footer, auth flows, and navigation behavior.

1. **Header**
   - Left: Logo + Station selector (populated via `GET /stations`)
   - Middle: Explore, My Ride, Search by Scooter ID
   - Right: Profile menu (auth-aware)
   - Active ride dot near “My Ride” when `/rides/current` is active
   - On station switch while active ride → block and show modal

2. **Footer**
   - Privacy, Accessibility, Terms, Helpline, © 2026 MetroScoot

3. **Auth**
   - `/login` and `/signup` forms (JWT on success)
   - Store JWT in `localStorage`
   - `GET /auth/me` after login; populate auth store
   - Logout clears state and cached ride session

**Flow:**
- Guest → Explore → Unlock → redirected to login
- Login success → return to prior intent (unlock or ride page)

---

## Phase 2 — Home Page (Visual + Ride Status)
**Goal:** Deliver animated map and live ride status card.

1. **Animated Station Map**
   - 3 station markers on graph-style road grid
   - Scooter dots move along predefined paths (no random float)
   - Click station → smooth zoom and focus

2. **Ride Status Card**
   - If `GET /rides/current` returns active:
     - `[ACTIVE] [Timer] [₹ Cost]` and Go to My Ride
   - Else show Start a Ride → `/explore`
   - Timer: derived from `started_at` + client clock

---

## Phase 3 — Explore Page (Core UX)
**Goal:** Station selection → scooter map → detail → unlock.

1. **Station Required**
   - If no station selected → prompt to select from header

2. **Map + Detail Panel**
   - Right: static station map with roads and scooter dots
   - Left: availability counter and selected scooter details

3. **Scooter Colors**
   - Green > 70
   - Orange > 40
   - Red < 20 (unlock disabled)

4. **Unlock Flow**
   - Click scooter → details panel shows:
     - ID, Battery %, Availability, Unlock button
   - Unlock modal with access key input
   - `POST /rides/unlock` → on success:
     - Set ride store
     - Redirect to `/my-ride`

5. **Scooter List**
   - Scroll list below map
   - Clicking a row selects same scooter

**Flow:**
Station select → map renders → select scooter → unlock modal → ride active

---

## Phase 4 — My Ride Page (Lifecycle UI)
**Goal:** Manage ride state and controls.

1. **No Auth**
   - “Please log in to manage rides.”

2. **No Active Ride**
   - Book a Ride → `/explore`

3. **Active Ride**
   - Show `[ACTIVE] [Timer] [₹ Cost]`
   - Scooter ID + Station + Battery + Deposit flag

4. **Controls**
   - Pause: `POST /rides/{id}/pause`
   - Resume: `POST /rides/{id}/resume`
   - End: `POST /rides/{id}/end` → redirect to `/receipts`

5. **Pause Cap**
   - Track `total_pause_seconds`
   - Disable pause at 10 mins total
   - Countdown UI is client-driven

---

## Phase 5 — Receipts Page
**Goal:** History and summary for ended rides.

1. Summary panel
   - `GET /rides/summary` → total rides/spent/distance

2. Receipts list
   - `GET /rides/receipts`
   - Show station, scooter, date, duration, distance, cost
   - Optional modal with full details

---

## Phase 6 — Profile Page
**Goal:** Auth-gated user profile.

- `GET /auth/me`
- Show name, email, phone
- Redirect to `/login` if unauthenticated

---

## Phase 7 — UX Safety + Recovery
**Goal:** Hardening and reconciliation.

1. Prevent Unlock If Ride Exists
   - Before unlock, call `/rides/current`
   - If exists → redirect `/my-ride`

2. Prevent Station Switch During Active Ride
   - Block in header; show modal

3. Recovery on Refresh
   - On app boot:
     - load JWT → call `/auth/me`
     - call `/rides/current`
     - restore ride store and session cache

---

## Flow Summary (User Journey)
1. Open app → select station  
2. Explore scooters → battery check → unlock (access key)  
3. Ride active → view timer and cost  
4. Pause/resume (10 min cap)  
5. End ride → receipts and summary  

---

## Important Changes/Interfaces
- New Zustand stores for `auth`, `station`, `ride`
- API client wrappers for backend endpoints
- `metroscoot.session` cache in localStorage

---

## Test Scenarios (Frontend)
1. No station selected → Explore shows prompt
2. Scooter with battery < 20 → unlock disabled
3. Unlock as guest → redirected to login
4. Unlock success → My Ride shows active state
5. Pause/resume updates UI and respects 10-min cap
6. End ride → receipt list updates
7. Reload while ride active → state restored from `/rides/current`

---

## Assumptions
- Backend is reachable at `http://localhost:8000`
- JWT stored in localStorage is acceptable
- Lucide icons will be imported during implementation
- Distance is 0 until telemetry exists
