import { money, totals } from "../invoice.js";

export default function InvoicePreview({ inv }) {
  const { subtotal, tax, total } = totals(inv);

  return (
    <article className="invoice" id="invoice-document">
      <header className="inv-head">
        <div>
          <h2 className="inv-title">INVOICE</h2>
          <p className="inv-number">{inv.number || "—"}</p>
        </div>
        <div className="inv-from">
          <strong>{inv.from.name || "Your name"}</strong>
          {inv.from.email && <span>{inv.from.email}</span>}
          {inv.from.address && <span className="pre">{inv.from.address}</span>}
        </div>
      </header>

      <section className="inv-meta">
        <div>
          <span className="muted">Bill to</span>
          <strong>{inv.to.name || "Client name"}</strong>
          {inv.to.email && <span>{inv.to.email}</span>}
          {inv.to.address && <span className="pre">{inv.to.address}</span>}
        </div>
        <div className="inv-dates">
          <div><span className="muted">Issued</span><span>{inv.issueDate || "—"}</span></div>
          <div><span className="muted">Due</span><span>{inv.dueDate || "—"}</span></div>
        </div>
      </section>

      <table className="inv-table">
        <thead>
          <tr>
            <th>Description</th>
            <th className="r">Qty</th>
            <th className="r">Rate</th>
            <th className="r">Amount</th>
          </tr>
        </thead>
        <tbody>
          {inv.items.map((it) => (
            <tr key={it.id}>
              <td>{it.description || <span className="muted">—</span>}</td>
              <td className="r">{Number(it.qty) || 0}</td>
              <td className="r">{money(it.rate, inv.currency)}</td>
              <td className="r">
                {money((Number(it.qty) || 0) * (Number(it.rate) || 0), inv.currency)}
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <div className="inv-summary">
        <div><span>Subtotal</span><span>{money(subtotal, inv.currency)}</span></div>
        <div><span>Tax ({Number(inv.taxRate) || 0}%)</span><span>{money(tax, inv.currency)}</span></div>
        <div className="grand"><span>Total</span><span>{money(total, inv.currency)}</span></div>
      </div>

      {inv.notes && <p className="inv-notes">{inv.notes}</p>}
    </article>
  );
}
