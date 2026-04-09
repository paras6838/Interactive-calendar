# 📅 Wall Calendar — Interactive React Component

# Dark Mode 
<img width="1919" height="1030" alt="Screenshot 2026-04-09 113136" src="https://github.com/user-attachments/assets/c29dc9e0-dff3-4698-8ad6-223bc5d16e80" />

# Light Mode 
<img width="1919" height="1030" alt="Screenshot 2026-04-09 113108" src="https://github.com/user-attachments/assets/6b784da8-76b1-4fcb-b53e-b103653fdc69" />

# Video demo with responsive design 
https://github.com/user-attachments/assets/241ce581-3d11-43ea-b42b-03210da0e2e0






A polished, interactive wall calendar component built with React + Vite. Inspired by the physical wall calendar aesthetic, it features seasonal hero photography, date range selection, persistent notes, and a fully responsive layout.


## ✨ Features

## Core Requirements
- **Wall Calendar Aesthetic** — Each month has a curated seasonal hero photo (Unsplash) that transitions when navigating months. The image overlays the month name for a magazine-quality finish.
- **Day Range Selector** — Click a start date, then an end date. Clear visual states for start (gradient pill), end (gradient pill), days in between (highlighted band), and a live hover preview while selecting.
- **Integrated Notes** — Notes are attached to the selected date range. Saved notes persist across browser sessions via `localStorage` and appear as a scrollable list with delete support.
- **Fully Responsive** — Desktop: side-by-side hero panel + calendar grid. Mobile (≤740px): stacked vertically, full-width, touch-friendly tap targets.

## Extra Features
- **Month flip animation** — Calendar grid animates on navigation (CSS 3D `rotateX`).
- **Per-month colour themes** — Accent colours, orb colours, and ambient background gradients all transition smoothly with the month.
- **Holiday markers** — 13 built-in holidays shown as accent dots with a tooltip on hover.
- **Note indicator dots** — Days that have attached notes show a subtle dot.
- **Hero image fade-in with skeleton** — Image loads progressively with a shimmer placeholder.
- **localStorage persistence** — Notes survive page refresh. Saved automatically on every change.
- **Range duration display** — Badge shows "N days" for multi-day selections.
- **Clear selection button** — One-tap reset for date range.
- **Today button** — Jump back to current month instantly.


## 🚀 Getting Started

## Prerequisites
- Node.js 18+ ([nodejs.org](https://nodejs.org))
- npm 9+

## Installation

```bash
 1. Clone the repository
git clone <your-repo-url>
cd wall-calendar

2. Install dependencies
npm install

3. Start the development server
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### Build for Production

```bash
npm run build
npm run preview   # preview the production build locally
```

## 🗂 Project Structure

src/
├── components/
│   ├── Calendar.jsx     # Right panel: grid + notes
│   ├── Day.jsx          # Single day cell with all visual states
│   ├── Header.jsx       # Left panel: hero image + nav + range badge
│   └── Notes.jsx        # Notes textarea + saved notes list
│
├── hooks/
│   └── useCalendar.js   # All calendar state, logic & localStorage sync
│
├── utils/
│   └── dateUtils.js     # Pure date helpers (no side effects)
│
├── styles/
│   └── calendar.css     # All styles via CSS classes + CSS variables
│
├── constants/
│   └── themes.js        # 12 monthly themes with images, colours, holidays
│
├── App.jsx              # Root: wires hook → components, injects CSS vars
└── main.jsx             # React entry point

## 🧠 Design Decisions

| Decision | Reason |
 **CSS custom properties for theming** | One place to change colours; transitions animate automatically via `transition` on CSS vars |
 **`useCalendar` hook** | Separates all state/logic from JSX, making components purely presentational |
 **`localStorage` for persistence** | Challenge spec asks for client-side only; no backend needed |
 **Unsplash images** | Free, high-quality, semantically matched to each month's season |
 **Jost + Playfair Display** | Jost is clean and geometric for UI text; Playfair adds editorial warmth for month names and quotes |
 **No inline styles** | All styling in `calendar.css` using class names for maintainability and separation of concerns |


## 📦 Tech Stack

- **React 18** — UI library
- **Vite 5** — Build tool and dev server
- **CSS Custom Properties** — Theme system
- **localStorage** — Client-side persistence
- **Unsplash** — Hero photography (no API key needed for static URLs)




