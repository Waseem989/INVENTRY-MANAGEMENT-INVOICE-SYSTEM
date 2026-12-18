import { useMemo, useState } from "react";
import { Pencil, Search, X, Save, Receipt, Plus, Trash2 } from "lucide-react";

const formatPrice = (price) => `Rs. ${Number(price || 0).toLocaleString("en-PK")}`;

function InvoiceList({ invoices = [], productList = [], onUpdate, compact = false }) {
  const [search, setSearch] = useState("");
  const [editing, setEditing] = useState(null);
  const [selectedProductId, setSelectedProductId] = useState("");

  const filteredInvoices = useMemo(() => {
    const term = search.trim().toLowerCase();
    return [...invoices]
      .sort((a, b) => new Date(b.date) - new Date(a.date))
      .filter((invoice) =>
        String(invoice.id).toLowerCase().includes(term) ||
        (invoice.customerName || "Walk-in Customer").toLowerCase().includes(term)
      );
  }, [invoices, search]);

  const startEdit = (invoice) => {
    setEditing({
      ...invoice,
      items: (invoice.items || []).map((item) => ({ ...item })),
    });
    setSelectedProductId("");
  };

  const changeItem = (index, field, value) => {
    setEditing((current) => ({
      ...current,
      items: current.items.map((item, i) =>
        i === index ? { ...item, [field]: value } : item
      ),
    }));
  };

  const addItem = () => {
    if (!selectedProductId || !editing) return;
    const product = productList.find(
      (item) => String(item.id) === String(selectedProductId)
    );
    if (!product) return;

    const existingIndex = editing.items.findIndex(
      (item) => String(item.id) === String(product.id)
    );

    if (existingIndex >= 0) {
      changeItem(
        existingIndex,
        "quantity",
        Number(editing.items[existingIndex].quantity || 0) + 1
      );
    } else {
      setEditing((current) => ({
        ...current,
        items: [
          ...current.items,
          {
            id: product.id,
            name: product.name,
            productId: product.productId,
            image: product.image,
            sellingPrice: Number(product.sellingPrice) || 0,
            quantity: 1,
          },
        ],
      }));
    }
    setSelectedProductId("");
  };

  const removeItem = (index) => {
    setEditing((current) => ({
      ...current,
      items: current.items.filter((_, i) => i !== index),
    }));
  };

  const invoiceTotal = (editing?.items || []).reduce(
    (sum, item) =>
      sum + Math.max(1, Number(item.quantity) || 1) * Math.max(0, Number(item.sellingPrice) || 0),
    0
  );

  const saveEdit = () => {
    if (!editing || !editing.items.length) return;
    const cleanItems = editing.items.map((item) => ({
      ...item,
      quantity: Math.max(1, Number(item.quantity) || 1),
      sellingPrice: Math.max(0, Number(item.sellingPrice) || 0),
    }));
    onUpdate({
      ...editing,
      items: cleanItems,
      total: cleanItems.reduce(
        (sum, item) => sum + item.quantity * item.sellingPrice,
        0
      ),
    });
    setEditing(null);
  };

  return (
    <section className="rounded-2xl border border-[#343b4c] bg-[#222938] p-4 sm:p-5">
      <div className="mb-4 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <div>
          <h2 className="flex items-center gap-2 text-base font-semibold text-white"><Receipt size={18} className="text-blue-400" /> Invoice List</h2>
          <p className="mt-1 text-xs text-gray-500">All generated invoice slips · {invoices.length} total</p>
        </div>
        <div className="relative w-full sm:max-w-xs">
          <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
          <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search invoice or customer..." className="w-full rounded-lg border border-[#343b4c] bg-[#191e2b] py-2.5 pl-9 pr-3 text-xs text-white outline-none focus:border-blue-500" />
        </div>
      </div>

      {filteredInvoices.length ? (
        <div className="overflow-x-auto">
          <table className="w-full min-w-[620px] text-left text-xs">
            <thead className="text-[10px] uppercase tracking-wider text-gray-500"><tr className="border-b border-[#343b4c]"><th className="px-3 py-3">Invoice</th><th className="px-3 py-3">Customer</th><th className="px-3 py-3">Date</th><th className="px-3 py-3">Items</th><th className="px-3 py-3">Total</th><th className="px-3 py-3 text-right">Action</th></tr></thead>
            <tbody>
              {filteredInvoices.map((invoice) => (
                <tr key={invoice.id} className="border-b border-[#343b4c]/70 text-gray-300 last:border-0">
                  <td className="px-3 py-4 font-semibold text-blue-300">{invoice.id}</td>
                  <td className="px-3 py-4">{invoice.customerName || "Walk-in Customer"}</td>
                  <td className="px-3 py-4">{new Date(invoice.date).toLocaleDateString("en-PK")}</td>
                  <td className="px-3 py-4">{(invoice.items || []).reduce((sum, item) => sum + Number(item.quantity), 0)} units</td>
                  <td className="px-3 py-4 font-semibold text-white">{formatPrice(invoice.total)}</td>
                  <td className="px-3 py-4 text-right"><button onClick={() => startEdit(invoice)} className="inline-flex items-center gap-1.5 rounded-lg border border-[#3b465b] px-3 py-2 text-blue-300 hover:bg-blue-500/10"><Pencil size={13} /> Edit</button></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : <div className="py-12 text-center text-xs text-gray-500">No invoices found.</div>}

      {editing && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4">
          <div className="max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-[#3b465b] bg-[#222938] p-5 shadow-2xl">
            <div className="mb-5 flex items-center justify-between">
              <div><h3 className="text-base font-semibold text-white">Update Invoice Items</h3><p className="mt-1 text-xs text-gray-500">{editing.id} · Add, change or remove products</p></div>
              <button onClick={() => setEditing(null)} className="rounded-lg p-2 text-gray-400 hover:bg-white/5" aria-label="Close edit invoice"><X size={18} /></button>
            </div>

            <label className="mb-4 block text-xs text-gray-400">Customer name
              <input value={editing.customerName || ""} onChange={(e) => setEditing({ ...editing, customerName: e.target.value })} placeholder="Walk-in Customer" className="mt-2 w-full rounded-lg border border-[#343b4c] bg-[#191e2b] px-3 py-2.5 text-sm text-white outline-none focus:border-blue-500" />
            </label>

            <div className="mb-4 rounded-xl border border-[#343b4c] bg-[#191e2b] p-3">
              <p className="mb-2 text-xs font-semibold text-white">Add product from inventory</p>
              <div className="flex flex-col gap-2 sm:flex-row">
                <select value={selectedProductId} onChange={(e) => setSelectedProductId(e.target.value)} className="min-w-0 flex-1 rounded-lg border border-[#343b4c] bg-[#222938] px-3 py-2.5 text-xs text-white outline-none focus:border-blue-500">
                  <option value="">Select a product...</option>
                  {productList.map((product) => (
                    <option key={product.id} value={product.id}>{product.name} · {formatPrice(product.sellingPrice)}</option>
                  ))}
                </select>
                <button type="button" onClick={addItem} disabled={!selectedProductId} className="inline-flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-xs font-semibold text-white hover:bg-blue-500 disabled:cursor-not-allowed disabled:opacity-40"><Plus size={14} /> Add Item</button>
              </div>
            </div>

            <div className="space-y-3">
              {editing.items.length ? editing.items.map((item, index) => (
                <div key={`${item.id}-${index}`} className="grid grid-cols-1 items-end gap-3 rounded-xl border border-[#343b4c] bg-[#191e2b] p-3 sm:grid-cols-[minmax(0,1fr)_100px_130px_auto]">
                  <div className="flex items-center gap-2 self-center"><span className="text-xl">{item.image || "📦"}</span><div><p className="text-xs font-semibold text-white">{item.name}</p><p className="mt-1 text-[10px] text-gray-500">{item.productId || "Inventory item"}</p></div></div>
                  <label className="text-[10px] text-gray-500">Quantity<input type="number" min="1" value={item.quantity} onChange={(e) => changeItem(index, "quantity", e.target.value)} className="mt-1 w-full rounded-md border border-[#343b4c] bg-[#222938] px-2 py-2 text-xs text-white" /></label>
                  <label className="text-[10px] text-gray-500">Unit price<input type="number" min="0" value={item.sellingPrice} onChange={(e) => changeItem(index, "sellingPrice", e.target.value)} className="mt-1 w-full rounded-md border border-[#343b4c] bg-[#222938] px-2 py-2 text-xs text-white" /></label>
                  <button type="button" onClick={() => removeItem(index)} className="inline-flex h-9 items-center justify-center gap-1 rounded-md border border-red-500/30 px-3 text-xs text-red-300 hover:bg-red-500/10" aria-label={`Remove ${item.name}`}><Trash2 size={14} /><span className="sm:hidden">Remove</span></button>
                </div>
              )) : <p className="rounded-xl border border-dashed border-red-500/40 p-6 text-center text-xs text-red-300">This invoice has no items. Add at least one product before saving.</p>}
            </div>

            <div className="mt-5 flex flex-col-reverse justify-between gap-3 border-t border-[#343b4c] pt-4 sm:flex-row sm:items-center">
              <p className="text-sm font-bold text-white">Updated total: {formatPrice(invoiceTotal)}</p>
              <div className="flex gap-2"><button onClick={() => setEditing(null)} className="rounded-lg border border-[#3b465b] px-4 py-2.5 text-xs text-gray-300">Cancel</button><button onClick={saveEdit} disabled={!editing.items.length} className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-xs font-semibold text-white hover:bg-blue-500 disabled:cursor-not-allowed disabled:opacity-40"><Save size={14} /> Save Changes</button></div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

export default InvoiceList;
