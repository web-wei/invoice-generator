import { money, newItem, totals } from "../invoice.js";

export default function LineItems({ inv, setInv }) {
  function updateItem(id, patch) {
    setInv((prev) => ({
      ...prev,
      items: prev.items.map((it) => (it.id === id ? { ...it, ...patch } : it)),
    }));
  }
  function addItem() {
    setInv((prev) => ({ ...prev, items: [...prev.items, newItem()] }));
  }
  function removeItem(id) {
    setInv((prev) => ({
      ...prev,
      items: prev.items.filter((it) => it.id !== id),
    }));
  }

  const { subtotal, tax, total } = totals(inv);

  return (
    <div className="lineitems">
      <div className="li-head">
        <span>Description</span>
        <span>Qty</span>
        <span>Rate</span>
        <span>Amount</span>
        <span />
      </div>

      {inv.items.map((it) => (
        <div className="li-row" key={it.id}>
          <input
            className="input"
            placeholder="Item description"
            value={it.description}
            onChange={(e) => updateItem(it.id, { description: e.target.value })}
          />
          <input
            className="input num"
            type="number"
            min="0"
            step="any"
            value={it.qty}
            onChange={(e) => updateItem(it.id, { qty: e.target.value })}
          />
          <input
            className="input num"
            type="number"
            min="0"
            step="any"
            value={it.rate}
            onChange={(e) => updateItem(it.id, { rate: e.target.value })}
          />
          <span className="li-amount">
            {money((Number(it.qty) || 0) * (Number(it.rate) || 0), inv.currency)}
          </span>
          <button
            className="li-remove"
            onClick={() => removeItem(it.id)}
            disabled={inv.items.length === 1}
            title={inv.items.length === 1 ? "Keep at least one item" : "Remove item"}
            aria-label="Remove item"
          >
            ✕
          </button>
        </div>
      ))}

      <button className="btn ghost add" onClick={addItem}>
        + Add line item
      </button>

      <div className="li-totals">
        <div className="li-tax">
          <label>
            Tax %
            <input
              className="input num"
              type="number"
              min="0"
              step="any"
              value={inv.taxRate}
              onChange={(e) =>
                setInv((prev) => ({ ...prev, taxRate: e.target.value }))
              }
            />
          </label>
        </div>
        <dl className="li-summary">
          <div><dt>Subtotal</dt><dd>{money(subtotal, inv.currency)}</dd></div>
          <div><dt>Tax</dt><dd>{money(tax, inv.currency)}</dd></div>
          <div className="grand"><dt>Total</dt><dd>{money(total, inv.currency)}</dd></div>
        </dl>
      </div>
    </div>
  );
}
