import { useEffect, useState } from "react";
import InvoiceForm from "./components/InvoiceForm.jsx";
import InvoicePreview from "./components/InvoicePreview.jsx";
import { blankInvoice, loadInvoice, saveInvoice } from "./invoice.js";

export default function App() {
  const [inv, setInv] = useState(loadInvoice);

  // Auto-save every edit so a refresh never loses work.
  useEffect(() => {
    saveInvoice(inv);
  }, [inv]);

  function reset() {
    if (confirm("Clear this invoice and start over?")) setInv(blankInvoice());
  }

  return (
    <div className="app">
      <header className="topbar">
        <div className="brand">
          <span className="brand-mark">🧾</span>
          <div>
            <h1>Invoice Generator</h1>
            <p className="sub">Fill it in, watch it build, print to PDF. Saved in your browser.</p>
          </div>
        </div>
        <div className="actions">
          <button className="btn ghost" onClick={reset}>Reset</button>
          <button className="btn" onClick={() => window.print()}>
            🖨 Print / Save PDF
          </button>
        </div>
      </header>

      <div className="layout">
        <section className="editor-pane" aria-label="Invoice editor">
          <InvoiceForm inv={inv} setInv={setInv} />
        </section>
        <section className="preview-pane" aria-label="Invoice preview">
          <InvoicePreview inv={inv} />
        </section>
      </div>

      <footer className="footer no-print">
        A portfolio project by{" "}
        <a href="https://github.com/web-wei" target="_blank" rel="noopener">web-wei</a>
        {" "}· React + Vite · prints with the browser, no server
      </footer>
    </div>
  );
}
