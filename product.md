# MetroScoot Product Overview

## Purpose
MetroScoot is a metro-station-based EV scooter rental web app. Users select a station (hub), browse scooters near that station, unlock a scooter using a proximity “access key” (mock), and manage an ongoing ride. The product is frontend-first; backend APIs will be added later and can be mocked for now.

## Scope (Current)
- Frontend UI with global fixed header and footer.
- Pages: Home, Explore, My Ride, Receipts, Profile, Login/Signup.
- Simple ride behavior: ride exists or not; ACTIVE/PAUSED UI only.
- Mocked auth (guest vs logged-in) and mocked unlock access key validation.

## Out of Scope (Deferred Hero Features)
- Full ride session state machine (IoT ACK, timeouts, deposit logic, persistence across reload).
- Live scooter telemetry engine (high-frequency updates, canvas interpolation, web worker geofence detection).

## Key Concepts
### Station / Metro Hub
- Stations are selectable hubs (initially 3 stations).
- Station selection starts empty for guest and logged-in users.
- The hub represents the station area/periphery where scooters are located.

### Scooter
Each scooter has:
- `scooterId`
- `batteryPercent` (0–100)
- `availability` (Available / Not Available)
- Optional: location on a simplified road grid (for maps)

Battery color theme rules (Explore page):
- Green if battery > 70%
- Yellow if battery > 40%
- Red if battery < 20% (red scooters are not unlockable)

### Ride (Simplified)
- A ride becomes “ongoing” after a scooter is unlocked.
- Unlock requires entering an access key (mock: any non-empty key).
- Once verified, ride status becomes ACTIVE.
- ACTIVE ride is shown on Home and My Ride pages.

## Global Layout (All Pages)
### Fixed Header
Left to right:
- App logo
- Station dropdown selector (initially empty; 3 stations)
- Explore link
- My Ride link
- Search bar for Scooter ID (search input UI)
- Profile icon with dropdown:
  - Profile
  - Receipts
  - Logout

Auth behavior:
- If not logged in, Profile redirects to login/signup.

### Footer
Links:
- Privacy
- Accessibility
- Terms
- Helpline

## Pages & Flows
### 1) Home (`/`)
**Section A: Animated Station Map**
- 3 stations shown as 📍 icons.
- Background is a grid/road network with connected roads.
- Scooters are moving dots that travel on road tracks.
- Clicking a station zooms into that station area and shows more moving scooters.
- This map is for visual/interactive feel; it is not the Explore map.

**Section B: Ride Status Panel (Conditional)**
- If logged in AND ongoing ride:
  - Row of 3 pill boxes (not clickable):
    - ACTIVE (green)
    - Ride duration timer (e.g., 12m 34s)
    - Cost meter (e.g., ₹86.00)
  - Button: Go to My Ride → `/my-ride`
- If no ongoing ride:
  - Button: Start a Ride → `/explore`

### 2) Explore (`/explore`)
**Station selection requirement**
- If no station selected: show prompt “Select a station to continue.”
- If station selected: render station map + scooter list.

**Layout**
- Left panel:
  - Availability counter (e.g., 12/20 available)
  - Scooter details panel (only when a scooter is clicked)
- Right panel:
  - Station map (static)

**Station Map Behavior**
- Show station name + 📍 icon.
- Roads displayed in grid/road style.
- Scooters are stationary dots placed on roads.
- Dot color reflects battery thresholds.
- Clicking a scooter dot shows its details in the left panel.

**Scooter Details Panel (only when selected)**
Shows exactly:
- Scooter ID
- Charge (battery %)
- Availability (Available / Not Available)
- Unlock button (only if Available and battery not red)

Unlock button behavior:
- If not logged in: prompt login (modal) or redirect to login.
- If logged in: open access key modal and proceed.

**Scroll-down list**
- Below the map (on scroll), show a list of scooters with battery.
- Each row is clickable and populates the same scooter details panel.

### 3) My Ride (`/my-ride`)
- If no ongoing ride:
  - Show “Book a Ride” button.
  - If not logged in: show popup “Log in first.”
  - If logged in: navigate to `/explore`.

- If ongoing ride exists:
  - Show ACTIVE (green), duration, cost (same row as Home).
  - Ride controls:
    - Pause Ride button with 10-minute countdown
    - When paused: show countdown
    - After 10 minutes: pause becomes disabled
    - Resume Ride button appears/enabled when paused

### 4) Receipts (`/receipts`)
Opened from profile dropdown.

**Layout**
- Left summary panel:
  - Total rides
  - Total amount spent
  - Total distance traveled
- Main area:
  - List of past ride entries:
    - Station
    - Scooter ID
    - Date
    - Distance
    - Total duration
    - Price

### 5) Profile (`/profile`)
- If logged in: show user name, phone, email.
- If not logged in: redirect to login/signup.

### 6) Login/Signup (`/login` or `/signup`)
- Target for authentication-required actions.
- Visuals not fully specified yet.

## Unlock Flow (Core Ride Start)
- Triggered from Explore scooter details panel via Unlock.
- Modal: Enter Access Key
- Input field: Access Key
- Button: Verify
- Mock verification: any non-empty key is accepted.
- On success:
  - Ride starts and becomes ACTIVE
  - Redirect to `/my-ride`
  - Home shows ongoing ride panel

## Auth Behavior (Frontend Logic)
- Two states: Guest / Logged-in
- Logged-in enables unlocking and ride management
- Guest can browse stations/scooters but cannot unlock
- Use localStorage or a mock session to simulate auth

## Suggested Mock Data Contracts
**Station**
- `id`
- `name`

**Scooter**
- `id`
- `batteryPercent`
- `available` (boolean)
- `stationId`

**Ride**
- `status`: `ACTIVE` | `PAUSED` | `NONE`
- `startTime`
- `elapsedSeconds`
- `cost`
