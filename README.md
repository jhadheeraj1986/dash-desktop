# Desk Dashboard (DashDesktop)

A sleek, zero-backend, OLED-friendly **4-screen landscape desk dashboard & PWA** built with vanilla HTML, CSS, and JavaScript. Designed to turn a spare phone, tablet, or secondary monitor into an always-on desk companion for time, weather, news, photos, music, focus sessions, and Google Workspace productivity.

---

## Screenshots

<table>
  <tr>
    <td align="center"><img src="img/1.jpg" width="260" alt="Screen 1" /></td>
    <td align="center"><img src="img/2.jpg" width="260" alt="Screen 2" /></td>
    <td align="center"><img src="img/3.jpg" width="260" alt="Screen 3" /></td>
  </tr>
  <tr>
    <td align="center"><img src="img/4.jpg" width="260" alt="Screen 4" /></td>
    <td align="center"><img src="img/5.jpg" width="260" alt="Screen 5" /></td>
    <td align="center"><img src="img/6.jpg" width="260" alt="Screen 6" /></td>
  </tr>
  <tr>
    <td align="center" colspan="3"><img src="img/7.jpg" width="260" alt="Screen 7" /></td>
  </tr>
</table>

---

## Feature List

### Screen 1 — News & Photos

- **Gemini AI News Brief**: Curates and summarizes headlines across your configured interests (`config.js`), with category filter tabs, configurable auto-refresh (default every 1–2 hours + wake-up check), manual refresh (`↻`), and a full-screen reader popup with **Open Full Story ↗**.
- **Google Photos Frame**: Pick photos via Google Photos Picker and run an auto-advancing slideshow. Selected photos are cached in **IndexedDB** so they persist across reloads and re-logins. Tap any photo to maximize.

### Screen 2 — Home Dashboard

- **Hero Clock & Live Weather**: Large `HH:MM` + seconds/`AM·PM` clock, day/date display, and single-line live weather powered by **Open-Meteo** (no API key required).
- **Alarm Widget**: Create one-time, daily, weekday, weekend, or custom-day alarms with quick `+15m`/`+30m`/`+1h` presets, toggle `ON`/`OFF`, delete (`✕`), built-in Web Audio tone presets, or upload a **custom audio file** (persisted in IndexedDB).
- **YouTube Music Player**: Compact tile with Play/Pause/Next/Prev, seek bar, search, queue, and a **fullscreen popup** featuring search, suggestions, queue management, **My Playlists** (including creating new playlists), **♡ Like**, and **+ Playlist**.
- **Special Days Widget**: Automatically detects today's birthdays & anniversaries from **Google Contacts** and **Google Calendar**, with a **✓** button to mark each person done.
- **Scrolling Top News**: When there are 0 or 1 special days today, displays 2 stacked headlines at a time and auto-scrolls through 8 fetched stories (with `‹` / `›` controls and full-screen reader popup).
- **Upcoming Today**: Shows today's remaining meetings with relative countdown badges (`IN 2H`, `NOW · Xm left`) and a `+ Event` button.

### Screen 3 — Schedule & Tasks

- **Monthly Calendar**: Full-height calendar grid (including the last week of the previous month) with event indicator dots and date filtering.
- **Agenda**: Shows **Today** and **Tomorrow** schedules, supports creating local/Google events, importing `.ics` files, and adding `.ics` subscription URLs.
- **Google Tasks**: Two-way synced to-do list with add, complete, and delete actions.

### Screen 4 — Clean Clock & Focus

- **Minimal Clock**: Distraction-free `HH:MM` clock on the left half.
- **Pomodoro Focus Timer**: Selectable and inline-editable **Hours** and **Minutes** (`HH:MM:SS`), `−` / `+` buttons with fast long-press adjustment, `5m`/`15m`/`25m`/`45m` presets, Break/Focus mode switch, and a 5-ring completion chime.
- **Focus Notes**: Synced to `localStorage` and **auto-saved to a Google Doc** (`Date: ... at ... \nNotes: ...`) when a Focus session finishes (or manually via **Save to Doc**).

### System Extras

- **Screen Wake Lock** keeps the display awake while open.
- **OLED Burn-In Protection** subtly shifts the layout every 5 minutes (`oledPixelShift: true`).
- **Optional PC Telemetry** card when a local stats endpoint is reachable.

---

## How to Use

1. **Clone the repository**:

   ```bash
   git clone git@github.com:jhadheeraj1986/dash-desktop.git
   cd dash-desktop
   ```

2. **Create your config**:

   ```bash
   cp config.example.js config.js
   ```

   Edit `config.js` with your city/coordinates, `googleClientId`, `geminiApiKey`, and `focusNotesDocId`.
3. **Serve over HTTP** (do not open via `file://`, as Google OAuth & PWA features require an HTTP origin):

   ```bash
   python3 -m http.server 8080
   ```

   Then open `http://localhost:8080` in your browser.
4. **Sign in**: Tap **Google Sign-In** on the Home screen (Screen 2) to connect Calendar, Tasks, Photos, Contacts, Docs, and YouTube Music.
5. **Navigate**: Swipe left/right between the 4 screens, tap the bottom dots, or tap `⊞` to jump to any screen. Tap the main clock to enter fullscreen.

---

## Used Google Services

| Service | Purpose in DashDesktop |
| :--- | :--- |
| **Google Identity Services (OAuth 2.0)** | Client-side sign-in & access tokens |
| **Google Calendar API** | Read events/birthdays & create new events |
| **Google Tasks API** | Two-way synced To-Do list |
| **Google Photos Picker API** | Select photos for the Screen 1 slideshow |
| **Google Docs API** | Append Focus Notes on timer completion / manual save |
| **Google People API (Contacts)** | Fetch contact birthdays & anniversaries for Special Days |
| **YouTube Data API v3 & IFrame API** | Playback, search, playlists, liking tracks & creating playlists |
| **Gemini API** | AI news curation and 2–3 sentence story summaries |

---

## How to Get `geminiApiKey` and `googleClientId`

### 1. Gemini API Key (`geminiApiKey`)

1. Open [Google AI Studio — API Keys](https://aistudio.google.com/app/apikey).
2. Sign in and click **Create API key**.
3. Copy the key into `geminiApiKey` in `config.js`.

- Official guide: [Using Gemini API Keys](https://ai.google.dev/gemini-api/docs/api-key)

### 2. Google OAuth Client ID (`googleClientId`)

1. Open [Google Cloud Console — Credentials](https://console.cloud.google.com/apis/credentials).
2. Create or select a project, then configure the **OAuth consent screen** (External → add yourself as a **Test user** while in Testing mode).
3. Click **Create Credentials → OAuth client ID → Web application**.
4. Under **Authorized JavaScript origins**, add the exact origin you serve from (e.g. `http://localhost:8080` or `http://127.0.0.1:8080`).
5. Copy the generated Client ID into `googleClientId` in `config.js`.

- Official guide: [Get your Google API client ID](https://developers.google.com/identity/gsi/web/guides/get-google-api-clientid)

---

## How to Enable Required Google Services

In [Google Cloud Console — API Library](https://console.cloud.google.com/apis/library), select your project and enable each of the following APIs:

1. **Google Calendar API**
2. **Google Tasks API**
3. **Google Photos Picker API**
4. **Google Docs API**
5. **Google People API**
6. **YouTube Data API v3**

- Official guide: [Enable and disable APIs in Google Cloud](https://support.google.com/googleapi/answer/6158841)

---

## How to Setup on Mobile

Because Google OAuth, Wake Lock, and PWA fullscreen require an `http://localhost` (or HTTPS) origin rather than opening `index.html` as a `file://` URL, you can run any lightweight HTTP server app directly on your phone:

- **Recommended Free Android App**: [Simple HTTP Server](https://play.google.com/store/apps/details?id=jp.ubi.common.http.server) (any mobile HTTP server app works)
- **Steps**:
  1. Copy the `dash-desktop` folder (including `index.html`, `manifest.json`, and your configured `config.js`) to your phone's storage.
  2. Open the HTTP server app, set the **Document Root** to the `dash-desktop` folder, and set the port to `8080` (matching your Authorized JavaScript Origin in Google Cloud Console).
  3. Start the server and open `http://localhost:8080` in Chrome.
  4. In Chrome's menu (`⋮`), tap **Add to Home screen** (or **Install app**) to launch it in full-screen landscape mode.
