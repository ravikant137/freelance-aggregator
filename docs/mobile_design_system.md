# 📱 Mobile UX & Design System: Freelance Job Aggregator AI

This document details the user experience architecture, design system, and component structures for the "Freelance Job Aggregator AI" mobile application—optimized for premium fintech aesthetics.

---

## 1. 📐 Design Tokens & System

### Colors
**Dark Mode (Default & Primary Target)**
- **Background:** `#0B0C10` (Deep Void)
- **Surface Level 1 (Cards):** `#1A1C23` (Midnight Gray)
- **Surface Level 2 (Elevated):** `#252830`
- **Primary Accent:** `#6366F1` (Indigo Neon)
- **Secondary Accent:** `#A855F7` (Purple Pulse)
- **Success/Match:** `#10B981` (Emerald)
- **Text Primary:** `#F8FAFC`
- **Text Secondary:** `#94A3B8`

### Typography (Inter or Outfit)
- **H1 (Large Headers):** 32px, Bold, -1% Tracking (e.g., Greetings)
- **H2 (Section Titles):** 24px, SemiBold
- **H3 (Card Titles):** 18px, Bold
- **Body (Primary):** 16px, Regular, 150% Line Height
- **Caption (Tags/Time):** 12px, Medium

### Spacing & Geometry
- **Grid System:** 8pt grid (`8, 16, 24, 32, 48`...)
- **Border Radius:** 
  - Cards & Modals: `16px` (Smooth rounded)
  - Buttons: `9999px` (Pill shape)
  - Tags/Chips: `8px`
- **Shadows/Glow:** Soft drop-shadows with the Primary Accent tint (`0 4px 20px rgba(99,102,241, 0.15)`) for CTA buttons.

---

## 2. 🧩 Component Hierarchy

```text
App
 ├── Navigation/
 │    └── BottomTabBar (Home, Jobs, Applications, Assistant, Profile)
 ├── Shared UI/
 │    ├── GlassCard (Generic wrapper with blur and border)
 │    ├── GradientButton (Primary CTA)
 │    ├── OutlineButton (Secondary CTA)
 │    ├── Avatar (User image)
 │    ├── MetricWidget (For score/earnings)
 │    └── AI_SparkleIcon (Lottie animation for AI actions)
 └── Domain Components/
      ├── JobCard
      │    ├── PlatformLogo
      │    ├── JobTitle
      │    ├── BudgetPill
      │    ├── MatchScoreRing (Circular progress)
      │    └── SkillTagList
      ├── ProposalEditorView
      │    ├── ToneSlider
      │    ├── EditableTextArea
      │    └── MarkdownViewer
      └── AIChatBubble
```

---

## 3. 🖼️ Screen-by-Screen UI Breakdown

### 1. Home Screen (AI Overview)
- **Header:** "Welcome back, {Name}" with subtle animated wave icon. Top right has a bell icon (with notification dot).
- **Hero Section:** A sleek GlassCard stretching full width. 
  - Text: "Your Daily AI Summary"
  - Metrics: 14 New High-Match Jobs | 3 Responses
- **Section: Best Match Today:** A horizontal scrolling carousel of `JobCard`s strictly filtered for >= 90% AI Match Score.
- **Section: Trending Skills:** A small tag cloud showing skills currently commanding high rates (e.g., `+12% demand for Python`).

### 2. Jobs Screen (Browse)
- **Sticky Header:** Search bar with a microphone icon for voice search. Below the search bar is a horizontal scrolling row of `Filter Chips` (Budget $, Remote, Expert).
- **List View:** Infinite vertical scroll of `JobCard`s.
- **Empty/Loading State:** Shimmer animation mimicking the `JobCard` structure.

### 3. Job Details Screen
- **Header:** Sticky top with "Back" on the left and a "Save (Bookmark)" icon on the right.
- **Top Block:** Enlarged Job Title, Platform Badge, and Client Rating.
- **Match Insights Module:** A dark glowing box displaying an AI-generated paragraph: *"You're a 92% match. Your Python and AWS skills perfectly align, but the client mentions Docker, which isn't in your profile."*
- **Body:** Cleanly formatted markdown of the job description.
- **Sticky Bottom Footer:** Full-width `GradientButton` saying **"✨ Generate AI Proposal"**.

### 4. AI Proposal Screen
- **Half-sheet Modal or Full Screen.**
- **Top:** "Drafting your proposal..." with a 2-second typing Lottie animation while generating.
- **Editor Area:** The generated text in a clean textbox. Sentences explicitly addressing client pain points are highlighted slightly in purple to show "where the AI worked its magic."
- **Tone Adjuster:** A segmented control at the bottom: `[ Friendly | Professional | Assertive ]`.
- **CTA:** Right side "Copy Text", Left side "Apply Directly" (invokes Chrome Extension sync or Deep Link to Upwork).

### 5. Application Tracker
- **Top Tabs:** Saved | Applied | Interview | Rejected.
- **List Items:** Minimal rows showing the Company/Job and a timeline dot.
- **Analytics Button (Top Right):** Opens a modal showing a line chart of Application volume vs. Engagement rate.

### 6. AI Assistant Screen
- **UI Paradigm:** Chat interface similar to ChatGPT.
- **Suggested Prompts:** "Give me a mock interview for Job X", "Analyze my resume", "What should I charge?".
- **Input:** Text field with Voice Dictation.

---

## 4. 🔀 User Flow Diagrams

### Core Apply Flow
```mermaid
graph TD
    A[Launch App] --> B[Home Screen]
    B --> |Tap 'Best Match' Card| C[Job Details]
    C --> |Tap 'AI Insights'| C1[View Skill Gaps]
    C --> |Tap 'Generate Proposal'| D[AI Proposal Engine]
    D --> E{Review Proposal}
    E --> |Needs changes| F[Adjust Tone / Edit]
    F --> D
    E --> |Looks Good| G[Tap 'Copy/Apply']
    G --> H[Track in Applications Tab]
```

---

## 5. 💡 Interaction & Micro-animation Details
- **Card Press:** When a user taps a `JobCard`, it slightly scales down `0.98x` for 100ms before navigating, giving tactile feedback.
- **Match Score Ring:** When loading the Job Detail page, the `92%` circle should animate, drawing itself from 0 to 92 over 800ms.
- **AI Generation:** When generating a proposal, the screen should have a subtle, slow-flowing background gradient (Indigo -> Deep Purple) to imply system "thinking."
- **Page Transitions:** Swipe-back iOS style gestures. Navigating between Bottom Tabs is an instant snap to prevent sluggishness, with the active tab icon bouncing slightly.
- **Success State:** When an application is moved to 'Applied', a subtle confetti burst (emerald green) drops from the top of the screen.

---

## 6. 🛠️ Development & Scalability Notes
- **React Native / Expo:** Use `Reanimated 3` for all fluid animations (especially the Match Score Ring and swipe gestures) to ensure they run at 60fps on the native UI thread.
- **Theming:** Use `styled-components` or `NativeWind` (Tailwind for React Native) to strictly enforce the Design Tokens and easily switch to Light mode if necessary.
- **Data Fetching:** Use `React Query (@tanstack/react-query)` with infinite scrolling to ensure buttery smooth job feeds and offline caching of saved jobs.
