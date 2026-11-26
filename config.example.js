// Copy this file to config.js and fill in your own keys/IDs.
window.DASHBOARD_CONFIG = {
    // Location & Weather
    cityLabel: "Bengaluru",
    latitude: 12.9716,
    longitude: 77.5946,
    weatherRefreshMinutes: 15,

    // Clock, Pomodoro & Photos
    use24HourClock: false,
    pomodoroWorkMinutes: 25,
    pomodoroBreakMinutes: 5,
    photoSlideSeconds: 12,

    // Google OAuth 2.0 Web Client ID (Required for Calendar, Tasks, Photos, Docs, Contacts & YT Music)
    googleClientId: "YOUR_GOOGLE_OAUTH_CLIENT_ID.apps.googleusercontent.com",

    googleScopes: [
        "https://www.googleapis.com/auth/youtube",
        "https://www.googleapis.com/auth/calendar",
        "https://www.googleapis.com/auth/tasks",
        "https://www.googleapis.com/auth/photospicker.mediaitems.readonly",
        "https://www.googleapis.com/auth/drive.readonly",
        "https://www.googleapis.com/auth/documents",
        "https://www.googleapis.com/auth/contacts.readonly"
    ].join(" "),

    // Google Doc ID for saving Focus Notes (from docs.google.com/document/d/<DOC_ID>/edit)
    focusNotesDocId: "YOUR_GOOGLE_DOC_ID",

    // Gemini AI News Curation (Free key from aistudio.google.com)
    geminiApiKey: "YOUR_GEMINI_API_KEY",
    geminiModel: "gemini-flash-lite-latest",
    newsRefreshHours: 1,
    newsMaxItems: 8,
    newsSlideSeconds: 12,
    newsInterests: ["India", "World", "Tech", "AI", "business", "economy", "Indian Politics", "Elections"],
    newsCustomPrompt:
        "Curate the most impactful breaking updates across my interests. Prioritize deep AI/ML breakthroughs, software engineering & systems news, major Indian tech/economy developments, and key global events. Skip clickbait and celebrity gossip. Write crisp 2-sentence summaries explaining why each story matters.",

    // Optional: Microsoft Azure SPA Client ID (for Outlook / Office 365 Calendars)
    msClientId: "",
    msAuthority: "https://login.microsoftonline.com/common",

    // Optional: Standalone YouTube Data API Key (not needed if you sign in with Google)
    youtubeApiKey: "",

    // Default YouTube Music Starter Queue
    starterTracks: [
        { id: "jfKfPfyJRdk", title: "lofi hip hop radio - beats to relax/study to", artist: "Lofi Girl" },
        { id: "4xDzrJKXOOY", title: "synthwave radio - beats to chill/game to", artist: "Lofi Girl" },
        { id: "DWcJFNfaw9c", title: "Chillhop Radio - jazzy & lofi hip hop beats", artist: "Chillhop Music" },
        { id: "rUxyKA_-grg", title: "lofi hip hop radio - beats to sleep/chill to", artist: "Lofi Girl" }
    ],

    // Optional: Local PC Telemetry Endpoint
    pcStatsUrl: "http://[IP_ADDRESS]/stats",
    pcPollOnlineMs: 2000,
    pcPollOfflineMs: 10000,
    pcTimeoutMs: 800,

    // OLED Screen Burn-In Protection
    oledPixelShift: true
};
