// Invoice data model, persistence, and money math — kept framework-free so it's
// easy to test and reuse.
const KEY = "invoice.draft.v1";

export function newItem(description = "", qty = 1, rate = 0) {
  return { id: crypto.randomUUID(), description, qty, rate };
}

export function blankInvoice() {
  const today = new Date().toISOString().slice(0, 10);
  return {
    currency: "USD",
    from: { name: "", email: "", address: "" },
    to: { name: "", email: "", address: "" },
    number: "INV-0001",
    issueDate: today,
    dueDate: "",
    items: [newItem("Web design — 10 hours", 10, 60)],
    taxRate: 0,
    notes: "Thank you for your business!",
  };
}

export function loadInvoice() {
  try {
    const saved = localStorage.getItem(KEY);
    return saved ? JSON.parse(saved) : blankInvoice();
  } catch {
    return blankInvoice();
  }
}

export function saveInvoice(inv) {
  try {
    localStorage.setItem(KEY, JSON.stringify(inv));
  } catch {
    /* storage may be full or blocked; non-fatal */
  }
}

export function money(n, currency = "USD") {
  const value = Number(n) || 0;
  try {
    return value.toLocaleString("en-US", { style: "currency", currency });
  } catch {
    return value.toFixed(2);
  }
}

export function totals(inv) {
  const subtotal = inv.items.reduce(
    (sum, it) => sum + (Number(it.qty) || 0) * (Number(it.rate) || 0),
    0
  );
  const tax = subtotal * ((Number(inv.taxRate) || 0) / 100);
  return { subtotal, tax, total: subtotal + tax };
}

export const CURRENCIES = ["USD", "EUR", "GBP", "CNY", "JPY", "CAD", "AUD", "INR"];
