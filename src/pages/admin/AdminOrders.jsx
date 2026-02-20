import { Plus, Download, Search } from "lucide-react";

export default function AdminOrders() {
  return (
    <div className="space-y-5">
      <div className="flex items-start justify-between gap-4">
        <div>
          <div className="text-2xl font-extrabold">Orders</div>
          <div className="text-sm text-slate-500">
            Track and manage all customer orders (0 total)
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button className="h-10 px-4 rounded-xl bg-slate-700 hover:bg-slate-800 text-white font-extrabold inline-flex items-center gap-2">
            <Download size={18} />
            Export
          </button>
          <button className="h-10 px-4 rounded-xl bg-orange-500 hover:bg-orange-600 text-white font-extrabold inline-flex items-center gap-2">
            <Plus size={18} />
            Add Order
          </button>
        </div>
      </div>

      <div className="bg-white rounded-2xl border shadow-sm p-4">
        <div className="flex items-center gap-2 border rounded-xl px-3 h-11">
          <Search size={18} className="text-slate-400" />
          <input placeholder="Search orders..." className="w-full outline-none text-sm" />
        </div>

        <div className="mt-5 bg-white rounded-2xl border p-10 flex flex-col items-center justify-center text-center">
          <div className="w-16 h-16 rounded-2xl bg-slate-100 flex items-center justify-center">
            <span className="text-3xl">🗃️</span>
          </div>
          <div className="mt-4 font-extrabold text-lg">No orders yet</div>
          <div className="text-sm text-slate-500">Orders from customers will appear here</div>
        </div>
      </div>
    </div>
  );
}