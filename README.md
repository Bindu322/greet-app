# Greeting Web Application

A modern greeting app with a centered UI and three random background animations (confetti, party popper, glowing burst).

## Requirements

- **Node.js** (v18 or later) and **npm** – [Download Node.js](https://nodejs.org/)

## Project structure

```
greeting app/
├── index.html          # Entry HTML
├── package.json        # Dependencies and scripts
├── vite.config.js      # Vite + Vitest config
├── README.md           # This file
└── src/
    ├── main.js         # App logic and Greet handler
    ├── main.test.js    # UI and greeting tests
    ├── animations.js   # Confetti, party popper, glowing burst
    ├── animations.test.js  # Animation tests
    └── style.css       # Centered, modern styles
```

## Commands to run

### 1. Install dependencies (first time)

```bash
cd "c:\Users\Gavim\greeting app"
npm install
```

### 2. Run the app (development)

```bash
npm run dev
```

Then open in the browser: **http://localhost:5173**

### 3. Build for production

```bash
npm run build
```

Preview the built app:

```bash
npm run preview
```

Then open: **http://localhost:4173**

### 4. Run tests (verify all features)

```bash
npm run test
```

Or via npx if the script fails:

```bash
npx vitest run
```

Watch mode (re-run on file changes):

```bash
npm run test:watch
```

## Features verified by tests

- Label **"Enter your Name"** is displayed.
- Text input has placeholder **"Type your name here"**.
- Button **"Greet"** is present.
- Clicking **Greet** shows **"Hello, &lt;name&gt;!"** below the button (or **"Hello, there!"** if empty).
- One of three animations runs at random on each click; previous animation is cleared so they do not overlap.
