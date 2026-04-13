# builder-pro-dynamic-page
"A professional dynamic content builder with live reordering and persistence, built for the recruitment assignment."
Builder Pro - Dynamic Content Builder
🌟 Project Overview
Builder Pro is a high-performance, interactive web application that enables users to compose personal content pages dynamically. This project highlights advanced state management and persistent UI/UX implementation using Vanilla JavaScript.

✨ Key Features
Component Palette: A streamlined sidebar containing Header, Text, Markdown, and Image blocks.

Dynamic Canvas: A centralized workspace for real-time page composition.

Intelligent Reordering: Vertical reordering of blocks with robust state updates.

Live Persistence: Full integration with localStorage ensures data is saved and loaded across browser sessions.

Markdown Support: A dedicated block for markdown-based content previewing.

🧠 Technical Decisions & Strategy
1. UI/UX Creative Choices
Minimalist Design: Inspired by modern SaaS tools, focusing on white space and clean typography (Inter Font) for better readability.

Contextual Controls: Reordering (Up/Down) and Delete controls are hidden by default and appear on hover to keep the UI intuitive and clutter-free.

2. State Management Strategy
Single Source of Truth: All canvas data is managed within a central array of objects (blocksData).

Modular Rendering: The render() function ensures that the UI always reflects the current state of the data array, making the code maintainable and reusable.

3. Persistence Implementation
Auto-Sync: Every interaction (add, edit, move, delete) triggers a sync to the browser's localStorage.

State Recovery: On initial load, the application hydrates the state from localStorage, allowing for a seamless "pick up where you left off" experience.

🛠️ Tech Stack
Frontend: HTML5, CSS3, JavaScript (ES6+)

Icons/Fonts: Google Fonts (Inter)

Storage: Web Storage API (Local Storage)
🚀 Live Demo: [Yahan apna Netlify/Vercel ka link paste karein]

📺 Video Walkthrough: [https://drive.google.com/file/d/1A9Uy6c4pX_9sjNDGqYtUxN2YbPieUX6f/view?usp=sharing]
