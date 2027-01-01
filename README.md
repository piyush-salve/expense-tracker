 # Expense Tracker

> A modern expense tracking application built with React, TypeScript, Tailwind CSS, and Chart.js — helping users record, categorise, and visualise their spending.

[![React](https://img.shields.io/badge/React-18.3-61DAFB?logo=react&logoColor=black)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.9-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-7.3-646CFF?logo=vite&logoColor=white)](https://vite.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4.1-06B6D4?logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![Chart.js](https://img.shields.io/badge/Chart.js-4.6-FF6384?logo=chartdotjs&logoColor=white)](https://www.chartjs.org/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](./LICENSE)

<!-- CI badge intentionally omitted — no .github/workflows/ci.yml exists in this project yet. -->

---

## 📖 Overview

**Expense Tracker** is a front-end-only web application for recording and reviewing personal expenses. It gives users a single place to log transactions, organise them by category, and see their spending patterns through charts instead of raw numbers.

### The Problem It Solves

Tracking spending in a notes app or spreadsheet makes it hard to see *where* money actually goes. Expense Tracker addresses this by:

- **Centralising expenses** in one clean interface
- **Categorising spending** so totals are meaningful
- **Visualising trends** with charts (Chart.js) instead of scrolling through rows
- **Persisting data locally** so entries survive a page refresh

---

## 🌐 Live Demo

> 🚧 **Not deployed yet.**
>
> This project runs locally. A live deployment URL will be added here once hosted (e.g. on Vercel, Netlify, or GitHub Pages).

```text
Live URL: TBD
```

To run it locally, see [Getting Started](#-getting-started).

---

## 📸 Screenshots

> **Add your actual screenshots here.** No screenshots exist yet — do not publish broken image links.

**Where to place them:**

```bash
mkdir -p docs/screenshots
# save captures here, then reference them in the table below
```

| Dashboard | Add Expense | Charts |
| --- | --- | --- |
| ![Dashboard](docs/screenshots/dashboard.png) | ![Add Expense](docs/screenshots/add-expense.png) | ![Charts](docs/screenshots/charts.png) |

**Recommended captures** (1280×800, light mode):
- `dashboard.png` — main view with expense list and summary
- `add-expense.png` — expense entry form
- `charts.png` — Chart.js visualisation (category / trend breakdown)
- `mobile.png` — responsive mobile layout

---

## ✨ Features

<!-- VERIFY: Confirm each bullet against your actual implementation before publishing. Remove anything not built. -->

- **Add expenses** with amount, category, and date
- **Expense list** with all recorded transactions
- **Category breakdown** for understanding where money is spent
- **Interactive charts** powered by Chart.js (via `react-chartjs-2`)
- **Summary totals** for quick financial overview
- **Delete / edit expenses** <!-- VERIFY: confirm this exists -->
- **Local persistence** so data survives a refresh <!-- VERIFY: confirm localStorage usage -->
- **Responsive layout** built with Tailwind CSS 4
- **Type-safe codebase** with TypeScript 5 (`strict` per tsconfig) <!-- VERIFY: confirm strict mode -->
- **Modern build** using Vite 7

---

## 🛠️ Tech Stack

Technologies genuinely used, verified from `package.json`:

| Area | Technology | Version |
| --- | --- | --- |
| UI | React (function components + hooks) | 18.3 |
| Language | TypeScript | 5.9 |
| Build tool | Vite | 7.3 |
| Styling | Tailwind CSS (via `@tailwindcss/vite`) | 4.1 |
| Charts | Chart.js + react-chartjs-2 | 4.6 / 6.0 |
| Dev server | Vite | 7.3 |
| Node types | @types/node | 22.19 |
| Build plugin | vite-plugin-singlefile | 2.3 |

**No external API is used** — all data is handled client-side. <!-- VERIFY: delete if you do call an API -->

---

## 🚀 Getting Started

### Prerequisites

- **Node.js** ≥ 18.x
- **npm** ≥ 9.x

### Installation

```bash
# 1. Clone the repository
git clone https://github.com/piyush-salve/expense-tracker.git

# 2. Navigate into the project
cd expense-tracker

# 3. Install dependencies
npm install

# 4. Start the development server
npm run dev
```

The app will be available at **http://localhost:5173**.

### Available Scripts

| Script | What it does |
| --- | --- |
| `npm run dev` | Start the Vite dev server |
| `npm run build` | Build for production |
| `npm run preview` | Preview the production build |

> Note: this project has no test or lint scripts configured in `package.json`.

---

## 📁 Project Structure

Based on your actual folder layout:

```text
expense-tracker/
├── src/                  # Application source code
│   ├── components/       # UI components <!-- VERIFY: exact subfolders -->
│   ├── hooks/            # Custom hooks <!-- VERIFY -->
│   ├── utils/            # Helpers <!-- VERIFY -->
│   ├── App.tsx           # Root component <!-- VERIFY filename -->
│   └── main.tsx          # Entry point <!-- VERIFY filename -->
├── index.html            # HTML entry (Vite)
├── package.json          # Dependencies & scripts
├── package-lock.json     # Lockfile
├── tsconfig.json         # TypeScript config
├── vite.config.ts        # Vite config
└── README.md
```

### Key Files

| Path | Purpose |
| --- | --- |
| `src/` | All application code — components, logic, and styles |
| `index.html` | Vite HTML entry point that mounts the React app |
| `vite.config.ts` | Vite configuration (React plugin, Tailwind plugin, single-file build) |
| `tsconfig.json` | TypeScript compiler configuration |
| `package.json` | Dependencies, scripts, and project metadata |

---

## 🔮 Future Improvements

- [ ] Deploy a live demo (Vercel / Netlify / GitHub Pages)
- [ ] Add unit tests (Vitest + React Testing Library)
- [ ] Add ESLint + Prettier for code quality
- [ ] Set up GitHub Actions CI
- [ ] Add income vs. expense tracking
- [ ] Monthly budget goals and alerts
- [ ] Export data to CSV / PDF
- [ ] Dark mode toggle
- [ ] Multi-currency support

---

## 🤝 Contributing

Contributions, issues, and feature requests are welcome. Feel free to check the [issues page](https://github.com/piyush-salve/expense-tracker/issues).

1. Fork the project
2. Create your branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

---

## 📄 License

Distributed under the **MIT License**. See [`LICENSE`](./LICENSE) for more information.

> ⚠️ Your `package.json` currently has no `"license"` field and no `LICENSE` file was visible in the project root. Either add a `LICENSE` file or remove this section — otherwise the link will be broken.

---

## 👤 Author

**Piyush Salve**

- GitHub: [@piyush-salve](https://github.com/piyush-salve)
- Repository: [expense-tracker](https://github.com/piyush-salve/expense-tracker)

---

<div align="center">

**⭐ If this project helped you, consider giving it a star!**

</div>