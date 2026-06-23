import LineItems from "./LineItems.jsx";
import { CURRENCIES } from "../invoice.js";

export default function InvoiceForm({ inv, setInv }) {
  const set = (patch) => setInv((prev) => ({ ...prev, ...patch }));
  const setParty = (which, patch) =>
    setInv((prev) => ({ ...prev, [which]: { ...prev[which], ...patch } }));

  return (
    <div className="form">
      <div className="field-grid two">
        <fieldset className="card">
          <legend>From (you)</legend>
          <input className="input" placeholder="Your name / business"
            value={inv.from.name} onChange={(e) => setParty("from", { name: e.target.value })} />
          <input className="input" placeholder="Email"
            value={inv.from.email} onChange={(e) => setParty("from", { email: e.target.value })} />
          <textarea className="input" placeholder="Address" rows="2"
            value={inv.from.address} onChange={(e) => setParty("from", { address: e.target.value })} />
        </fieldset>

        <fieldset className="card">
          <legend>Bill to (client)</legend>
          <input className="input" placeholder="Client name / business"
            value={inv.to.name} onChange={(e) => setParty("to", { name: e.target.value })} />
          <input className="input" placeholder="Email"
            value={inv.to.email} onChange={(e) => setParty("to", { email: e.target.value })} />
          <textarea className="input" placeholder="Address" rows="2"
            value={inv.to.address} onChange={(e) => setParty("to", { address: e.target.value })} />
        </fieldset>
      </div>

      <fieldset className="card">
        <legend>Invoice details</legend>
        <div className="field-grid four">
          <label className="lbl">
            Invoice #
            <input className="input" value={inv.number}
              onChange={(e) => set({ number: e.target.value })} />
          </label>
          <label className="lbl">
            Issue date
            <input className="input" type="date" value={inv.issueDate}
              onChange={(e) => set({ issueDate: e.target.value })} />
          </label>
          <label className="lbl">
            Due date
            <input className="input" type="date" value={inv.dueDate}
              onChange={(e) => set({ dueDate: e.target.value })} />
          </label>
          <label className="lbl">
            Currency
            <select className="input" value={inv.currency}
              onChange={(e) => set({ currency: e.target.value })}>
              {CURRENCIES.map((c) => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
          </label>
        </div>
      </fieldset>

      <fieldset className="card">
        <legend>Items</legend>
        <LineItems inv={inv} setInv={setInv} />
      </fieldset>

      <fieldset className="card">
        <legend>Notes</legend>
        <textarea className="input" rows="2" placeholder="Payment terms, thank-you note…"
          value={inv.notes} onChange={(e) => set({ notes: e.target.value })} />
      </fieldset>
    </div>
  );
}
