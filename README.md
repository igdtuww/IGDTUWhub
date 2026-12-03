# IGDTUWHub

> Centralized Academic, Career, Productivity, and Utility Portal for Students of **Indira Gandhi Delhi Technical University for Women (IGDTUW)**

[![Live Website](https://img.shields.io/badge/Live-Demo-brightgreen)](https://igdtuww.github.io/IGDTUWhub/)
[![PWA Ready](https://img.shields.io/badge/PWA-Installable-blue)](manifest.json)
[![Privacy](https://img.shields.io/badge/Toolkit-100%25%20Browser--Side-success)](toolkit.js)
[![Contributions Welcome](https://img.shields.io/badge/Contributions-Welcome-blue.svg)](CONTRIBUTING.md)
[![Tech Stack](https://img.shields.io/badge/Stack-HTML%20%7C%20CSS%20%7C%20JS-4b89dc)](style.css)

**IGDTUWHub** is a fast, login-free, installable Progressive Web App (PWA) built specifically for IGDTUW students. It brings together branch-wise notes and PYQs, CGPA & target planners, campus portals, a Pomodoro focus timer with ambient audio, an academic calendar with PDF viewer, an interactive chatbot (`IGDTUWBot`), and a 100% client-side **Student Utility Toolkit** (`#tools`) for everyday PDF, image, QR, ZIP, watermark, and file tasks.

---

## Table of Contents

- [Project Structure](#project-structure)
- [Core Features](#core-features)
  - [Student Utility Toolkit (11 Browser-Side Tools)](#1-student-utility-toolkit-11-browser-side-tools)
  - [Academic Resources & Global Search](#2-academic-resources--global-search)
  - [Official IGDTUW Portals & ScreenNote Spotlight](#3-official-igdtuw-portals--screennote-spotlight)
  - [CGPA & Target Calculator](#4-cgpa--target-calculator)
  - [Pomodoro Focus Timer & Study Tasks](#5-pomodoro-focus-timer--study-tasks)
  - [Event Calendar & Academic Calendar PDF](#6-event-calendar--academic-calendar-pdf)
  - [Quick Notes, Societies, Roadmaps & Study Break Games](#7-quick-notes-societies-roadmaps--study-break-games)
  - [IGDTUWBot Assistant](#8-igdtuwbot-assistant)
- [Offline & Browser Storage Architecture](#offline--browser-storage-architecture)
- [Tech Stack & Libraries](#tech-stack--libraries)
- [Running Locally](#running-locally)
- [Contributing](#contributing)
- [Authors & Collaborators](#authors--collaborators)

---

## Project Structure

```text
IGDTUWhub/
├── index.html               # App shell, navbar, portals/ScreenNote modals, IGDTUWBot & CDN libraries
├── style.css                # Dark-mode responsive layout, workbench styles, animations & mobile rules
├── script.js                # SPA router (#hash + history), academics, CGPA, Pomodoro, notes, bot & PWA
├── toolkit.js               # 11 client-side PDF, image, watermark, QR, ZIP & text utility tools
├── sw.js                    # Service worker caching core shell assets for offline resilience
├── manifest.json            # Web App Manifest for mobile/desktop PWA installation
├── coming-soon.html         # Upcoming feature landing page
├── IGDTUWHUB_Calendar.pdf   # Embedded IGDTUW Academic Calendar PDF
├── favicon.png              # Brand icon & PWA/bot avatar
├── music/                   # Focus timer ambient audio tracks
│   ├── cozy.mp3
│   ├── lofi.mp3
│   └── rain.mp3
├── CONTRIBUTING.md          # Guidelines for local setup and community contributions
└── README.md                # Project documentation
```

---

## Core Features

### 1. Student Utility Toolkit (11 Browser-Side Tools)

Accessible from **Tools** (`#tools`) or the **Home Quick Strip**, all tools run locally in the browser (`Zero Uploads`) with category filtering (`All`, `PDF`, `Image`, `Daily Utilities`), live tool search, collapsible category accordions, drag-to-reorder icons, favorite stars, and instant upload previews.

| Category | Tool | Capabilities |
| :--- | :--- | :--- |
| **PDF Tools** | **Merge PDF** | Combine multiple PDFs with Page-1 thumbnail previews and custom ordering |
| **PDF Tools** | **Split PDF** | Clickable visual page thumbnails for custom page extraction (`1-3, 5`) or split-all into `.zip` |
| **PDF Tools** | **Compress PDF** | Balanced, Strong, Lossless Cleanup, or **Target Size (`KB` / `MB`)** multi-pass compression |
| **PDF Tools** | **PDF to Image** | Render PDF pages to PNG or JPG at Standard (`1.5x`) or HD (`2.0x`) + batch `.zip` export |
| **PDF Tools** | **Add Watermark** | Stamp custom text or logo image watermarks onto PDFs or images with live `<canvas>` preview |
| **Image Tools** | **Compress Image** | Instant input preview strip, quality slider, resize widths, WebP/JPG/PNG & exact **`KB` / `MB`** targets |
| **Image Tools** | **Image to PDF** | Reorderable image thumbnails with Page Size (`A4`, `Letter`, `Fit`), Orientation & Margin settings |
| **Daily Utilities** | **QR Generator** | Generate customizable PNG QR codes for URLs, email, phone, and Wi-Fi credentials |
| **Daily Utilities** | **ZIP Creator** | Bundle assignments, folders, PDFs, and images into compressed `.zip` archives with previews |
| **Daily Utilities** | **File Renamer** | Single-file rename or batch prefix/suffix/find-replace/case/sequential numbering exported as `.zip` |
| **Daily Utilities** | **Word & Case** | Real-time word, character, sentence, and read-time stats + instant case conversion & clipboard copy |

### 2. Academic Resources & Global Search
- **Supported Branches:** CSE, CSE-AI, IT, ECE, ECE-AI, AIML, MAE, DMAM, and MAC.
- **Semester Hierarchy:** Browse Year &rarr; Semester &rarr; Subject &rarr; Notes, Syllabus, and Mid-Sem / End-Sem PYQs.
- **Pinned Subjects & Saved Shortcuts:** Pin individual subjects onto the Home dashboard or save branch/year/semester course shortcuts.
- **Global Subject Search:** Search across all branches directly from **Resources** or via **IGDTUWBot**.

### 3. Official IGDTUW Portals & ScreenNote Spotlight
- **Official IGDTUW Portals:** Instant access bar and **Quick View** modal on the Home page linking to the **IGDTUW ERP Portal**, **IGDTUW Main Website**, and **End-Term Exam Seat Checking**.
- **ScreenNote — Record & Annotate:** Featured creator Chrome extension spotlight on the Home page, details modal, and dismissible session toast linking directly to the Chrome Web Store.

### 4. CGPA & Target Calculator
- **Official IGDTUW 10-Point Grading Scale:**

  | Marks (%) | Grade | Grade Point |
  | :--- | :---: | :---: |
  | **93 – 100** | A+ | **10** |
  | **85 – 92** | A | **9** |
  | **77 – 84** | B+ | **8** |
  | **69 – 76** | B | **7** |
  | **61 – 68** | C+ | **6** |
  | **53 – 60** | C | **5** |
  | **45 – 52** | D | **4** |
  | **Below 45** | F | **0** |

- **Target CGPA Planner & Charts:** Computes the required average SGPA across remaining semesters with visual semester tracking via `Chart.js`.

### 5. Pomodoro Focus Timer & Study Tasks
- Custom Focus, Short Break, and Long Break durations saved across sessions.
- Integrated study to-do checklist inside the Pomodoro workspace and completed session counter.
- Built-in ambient study audio (`lofi.mp3`, `cozy.mp3`, `rain.mp3`) with volume control.

### 6. Event Calendar & Academic Calendar PDF
- Interactive monthly calendar covering campus orientations, fests, holidays, and exam windows.
- Add, view, and delete personal reminders (`YYYY-MM-DD`).
- Embedded viewer & direct access for [IGDTUWHUB_Calendar.pdf](IGDTUWHUB_Calendar.pdf).

### 7. Quick Notes, Societies, Roadmaps & Study Break Games
- **Quick Notes:** Create, edit, pin, search, and export notes directly to PDF using `jsPDF`.
- **Campus Societies Directory:** Categorized Technical, Cultural, Media, and Sports societies with keyword filtering.
- **Career Roadmaps:** Curated guides and external roadmap PDFs across software, AI/ML, mobile, AR/VR, and DSA.
- **Study Break Games:** Built-in Tic-Tac-Toe, Memory Match, Sliding Puzzle, Classic Pong, and a Mini Coding Quiz.

### 8. IGDTUWBot Assistant
- Floating chat assistant with quick-action chips for Notes, CGPA, Official Portals, Societies, Pomodoro, and Student Toolkit deep-links (`merge pdf`, `compress pdf`, `watermark`, `qr`, `zip`, `rename`, etc.) plus global subject matching.

---

## Offline & Browser Storage Architecture

IGDTUWHub operates without a backend database. Core assets are cached via [sw.js](sw.js) and [manifest.json](manifest.json) for installable offline support, while user preferences and saved study data persist in `localStorage`:

| Storage Key | Purpose |
| :--- | :--- |
| `cgpa_Semester <N>` | Saved subjects, credits, and marks/grades per semester |
| `igdtuw_saved_courses` | Saved branch/year/semester shortcut |
| `igdtuw_pinned_subjects` | Individual subjects pinned to the Home dashboard |
| `igdtuw_saved_notes` | Quick Notes entries (pinned state & timestamps) |
| `igdtuw_custom_events` | Custom personal events added to the Event Calendar |
| `igdtuw_pomodoro_count` / `_prefs` / `_tasks` | Completed Pomodoro count, custom timer/audio prefs & study checklist |
| `igdtuw_toolkit_order` / `_pins` / `_recent` / `_collapsed` | Custom tool order, starred favorites, recent tools & accordion states |

*(Session flag `igdtuw_screennote_seen` is stored in `sessionStorage` so the extension toast appears at most once per session.)*

---

## Tech Stack & Libraries

- **Core:** HTML5, CSS3 (Flexbox, Grid, Custom Properties), Vanilla JavaScript (ES6+)
- **PDF Processing & Generation:** [pdf-lib v1.17.1](https://cdn.jsdelivr.net/npm/pdf-lib@1.17.1/dist/pdf-lib.min.js), [PDF.js v3.11.174](https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js), [jsPDF v2.5.1](https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js)
- **Archives & QR Codes:** [JSZip v3.10.1](https://cdnjs.cloudflare.com/ajax/libs/jszip/3.10.1/jszip.min.js), [QRious v4.0.2](https://cdnjs.cloudflare.com/ajax/libs/qrious/4.0.2/qrious.min.js)
- **Visualization & Icons:** [Chart.js](https://cdn.jsdelivr.net/npm/chart.js), [Font Awesome 6](https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0-beta3/css/all.min.css), [Google Fonts (Poppins)](https://fonts.google.com/specimen/Poppins)

---

## Running Locally

Because IGDTUWHub is a static client-side web app, no build step or backend setup is required. Serving over a local HTTP server is recommended so Service Worker registration (`sw.js`) and PDF/fetch features work properly:

- **Python 3:**
  ```bash
  python -m http.server 8000
  ```
- **Node.js (`npx`):**
  ```bash
  npx serve
  ```

Then open `http://localhost:8000` (or the printed port) in your browser.

---

## Contributing

Contributions for updated notes, PYQs, syllabus updates, society info, and new student tools are always welcome! Read [CONTRIBUTING.md](CONTRIBUTING.md) before opening a pull request.

---

## Authors & Collaborators

- **Manvi Sinha** ([LinkedIn](https://www.linkedin.com/in/manviiiisinhhh/) / [Instagram](https://www.instagram.com/manvisinhha/)) &mdash; Frontend & UI/UX Design
- **Arni Goyal** ([LinkedIn](https://www.linkedin.com/in/arni-goyal-b2639b321/) / [Instagram](https://www.instagram.com/arni_1408/)) &mdash; Logic & Integrations
- **Divya Yadav** ([LinkedIn](https://www.linkedin.com/in/divya-yadav-3b7592322/) / [Instagram](https://www.instagram.com/divy.ayadav482/)) &mdash; Features & Data Curation

*Open-source and community-maintained for the IGDTUW student community.*
