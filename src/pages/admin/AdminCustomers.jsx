import { useMemo, useState } from "react";
import { customers } from "./adminData";
import { Search, Plus, Eye, Pencil, Trash2 } from "lucide-react";

function StatusPill({ status }) {
  const cls =
    status === "Active"
      ? "bg-emerald-100 text-emerald-700"
      : "bg-slate-100 text-slate-600";
  return (
    <span className={"px-3 py-1 rounded-full text-xs font-bold " + cls}>
      {status}
    </span>
  );
}

export default function AdminCustomers() {
  const [q, setQ] = useState("");

  const rows = useMemo(() => {
    const s = q.trim().toLowerCase();
    if (!s) return customers;
    return customers.filter(
      (c) =>
        c.name.toLowerCase().includes(s) ||
        c.email.toLowerCase().includes(s) ||
        c.phone.toLowerCase().includes(s)
    );
  }, [q]);

  return (
    <div className="space-y-5">
      <div className="flex items-start justify-between gap-4">
        <div>
          <div className="text-2xl font-extrabold">Customers</div>
          <div className="text-sm text-slate-500">Manage your customer information</div>
        </div>

        <button className="h-10 px-4 rounded-xl bg-orange-500 hover:bg-orange-600 text-white font-extrabold inline-flex items-center gap-2">
          <Plus size={18} />
          Add New Customer
        </button>
      </div>

      <div className="bg-white rounded-2xl border shadow-sm p-4">
        <div className="flex items-center gap-2 border rounded-xl px-3 h-11">
          <Search size={18} className="text-slate-400" />
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search customers..."
            className="w-full outline-none text-sm"
          />
        </div>

        <div className="mt-4 overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-slate-500 border-b">
                <th className="py-3 px-3">NAME</th>
                <th className="py-3 px-3">EMAIL</th>
                <th className="py-3 px-3">PHONE</th>
                <th className="py-3 px-3">STATUS</th>
                <th className="py-3 px-3">ACTIONS</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((c, idx) => (
                <tr key={idx} className="border-b last:border-b-0">
                  <td className="py-4 px-3 font-bold text-slate-900">{c.name}</td>
                  <td className="py-4 px-3 text-slate-600">{c.email}</td>
                  <td className="py-4 px-3 text-slate-600">{c.phone}</td>
                  <td className="py-4 px-3">
                    <StatusPill status={c.status} />
                  </td>
                  <td className="py-4 px-3">
                    <div className="flex items-center gap-3">
                      <button className="text-blue-600 hover:text-blue-800"><Eye size={18} /></button>
                      <button className="text-orange-500 hover:text-orange-700"><Pencil size={18} /></button>
                      <button className="text-red-500 hover:text-red-700"><Trash2 size={18} /></button>
                    </div>
                  </td>
                </tr>
              ))}
              {rows.length === 0 && (
                <tr>
                  <td className="py-8 px-3 text-slate-500" colSpan={5}>
                    No customers found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}