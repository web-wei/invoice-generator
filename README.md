# Invoice Generator

Create a clean, professional invoice in your browser and save it as a PDF — no
signup, no server, nothing leaves your device. Live preview while you type,
multi-currency totals, and your draft is auto-saved so a refresh never loses it.

> **Live demo:** <https://web-wei.github.io/invoice-generator/>

<!-- 截一张运行图存为 docs/screenshot.png，再取消下一行注释： -->
<!-- ![invoice generator screenshot](docs/screenshot.png) -->

## Features

- ✍️ **Live preview** — the invoice updates as you type
- ➕ **Line items** with auto-calculated amounts, subtotal, tax and total
- 💱 **Multi-currency** (USD, EUR, GBP, CNY, JPY, CAD, AUD, INR) with proper formatting
- 🖨 **Print / Save as PDF** — print CSS outputs just the document, clean and borderless
- 💾 **Auto-save** to `localStorage` — your draft survives a refresh
- 📱 Responsive two-pane layout that stacks on mobile
- 🔒 100% client-side — invoice data never leaves the browser

## Tech

- **React 18 + Vite**
- Plain CSS (light theme + dedicated print stylesheet)
- No backend, no dependencies beyond React

## Run locally

```bash
npm install
npm run dev        # http://localhost:5173
```

## Build

```bash
npm run build      # outputs to dist/
npm run preview
```

## How it works

- `src/invoice.js` holds the data model, `localStorage` persistence, and money/total
  math — framework-free and easy to reuse or test.
- The editor and preview share one state object in `App.jsx`; every edit auto-saves.
- Printing relies on a `@media print` stylesheet that hides the editor/chrome and
  renders only `#invoice-document`, so "Save as PDF" gives a tidy one-page invoice.

## License

MIT
