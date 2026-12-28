export const liveWorksData = [
  {
    id: "focuslock",
    title: "FocusLock",
    subtitle: "Native Android Productivity & Digital Wellbeing App",
    badge: "Published on PhonePe App Store",
    platform: "Android (com.digitalcontrol.app)",
    summary:
      "A local-first, offline-only native Android app built in Kotlin with Jetpack Compose. Zero accounts or external servers—all screen-time, habit, and blocking data stays privately on the device.",
    highlights: [
      {
        label: "App Blocker, Schedules & Strict Mode",
        detail:
          "1-tap Quick Block (15m–2h), automated Study/Work/Sleep schedules, Strict Mode exit cooldowns, and an Always-Allowed list.",
      },
      {
        label: "Customizable Focus Timer",
        detail:
          "Pomodoro focus/break sessions (15m, 25m, 45m, or custom) with task naming, session history, and auto-blocking.",
      },
      {
        label: "Daily Habits & Screen-Time Insights",
        detail:
          "7-day habit streak tracking paired with Today / 7-day / 30-day usage charts, top apps, and local report export.",
      },
    ],
    techStack: [
      "Kotlin 2.0",
      "Jetpack Compose",
      "Material 3",
      "MVVM + Hilt",
      "Room & DataStore",
      "WorkManager",
      "AccessibilityService",
      "UsageStatsManager",
    ],
    primaryCta: {
      label: "Get on PhonePe App Store",
      url: "https://www.phonepeappstore.com/apps/productivity/focuslock/com.digitalcontrol.app/?page=details&id=com.digitalcontrol.app",
    },
    type: "mobile",
  },
  {
    id: "holymission",
    title: "Holy Mission",
    subtitle: "End-to-End NGO Web Platform & Deployment",
    badge: "Live Production Website",
    platform: "Web (holymission.org.in)",
    summary:
      "Designed, built, and deployed a complete React SPA paired with lightweight PHP backend scripts on Apache shared hosting—featuring dynamic UPI donations, SEO structured data, and security hardening.",
    highlights: [
      {
        label: "Dynamic UPI Donations & Zero-Fee Workflows",
        detail:
          "Live NPCI-compliant upi://pay QR code generation (qrcode.react) with instant WhatsApp and email receipt workflows.",
      },
      {
        label: "React + Vite SPA & PHP Backend Bridge",
        detail:
          "Client-side routing (react-router-dom), Framer Motion animations, and PHP endpoints for dynamic gallery scanning and contact delivery.",
      },
      {
        label: "Production Security, SEO & Hosting",
        detail:
          "Apache .htaccess HTTPS redirects, CSP/HSTS/X-Frame-Options headers, schema.org JSON-LD, sitemap.xml, and DirectAdmin deployment.",
      },
    ],
    techStack: [
      "React & Vite",
      "react-router-dom",
      "Framer Motion",
      "PHP",
      "Apache .htaccess",
      "UPI QR (qrcode.react)",
      "JSON-LD SEO",
    ],
    primaryCta: {
      label: "Visit Live Website",
      url: "https://holymission.org.in/",
    },
    type: "web",
  },
];
