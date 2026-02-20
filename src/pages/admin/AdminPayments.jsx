import { Download, Search, ChevronDown } from "lucide-react";
import { paymentStats, transactions } from "./adminData";

function SmallStat({ title, value, sub, icon }) {
  return (
    <div className="bg-white rounded-2xl border shadow-sm p-5">
      <div className="flex items-center justify-between">
        <div className="text-sm font-bold text-slate-700">{title}</div>
        <div className="text-orange-500 font-extrabold">{icon}</div>
      </div>
      <div className="mt-3 text-2xl font-extrabold">{value}</div>
      <div className="mt-1 text-xs text-slate-500">{sub}</div>
    </div>
  );
}

function StatusPill({ status }) {
  const cls =
    status === "Completed"
      ? "bg-red-500 text-white"
      : status === "Pending"
      ? "bg-amber-500 text-white"
      : "bg-slate-200 text-slate-700";
  return <span className={"px-3 py-1 rounded-full text-xs font-extrabold " + cls}>{status}</span>;
}

export default function AdminPayments() {
  return (
    <div className="space-y-5">
      <div className="flex items-start justify-between gap-4">
        <div>
          <div className="text-2xl font-extrabold">Payments</div>
          <div className="text-sm text-slate-500">Manage and track all payment transactions</div>
        </div>

        <button className="h-10 px-4 rounded-xl bg-orange-500 hover:bg-orange-600 text-white font-extrabold inline-flex items-center gap-2">
          <Download size={18} />
          Export Report
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5">
        <SmallStat
          title="Total Revenue"
          value={`$${paymentStats.totalRevenue}`}
          sub="+12.5% from last month"
          icon="$"
        />
        <SmallStat
          title="Successful Payments"
          value={paymentStats.successful}
          sub="100.0% success rate"
          icon="✓"
        />
        <SmallStat
          title="Pending Payments"
          value={paymentStats.pending}
          sub="Awaiting confirmation"
          icon="⏳"
        />
        <SmallStat
          title="Failed Payments"
          value={paymentStats.failed}
          sub="0.0% failure rate"
          icon="✕"
        />
      </div>

      {/* Search + filters */}
      <div className="bg-white rounded-2xl border shadow-sm p-4">
        <div className="grid grid-cols-1 xl:grid-cols-6 gap-3 items-end">
          <div className="xl:col-span-4">
            <div className="text-xs font-bold text-slate-600 mb-2">Search</div>
            <div className="flex items-center gap-2 border rounded-xl px-3 h-11">
              <Search size={18} className="text-slate-400" />
              <input
                placeholder="Search by transaction ID, customer..."
                className="w-full outline-none text-sm"
              />
            </div>
          </div>

          <div>
            <div className="text-xs font-bold text-slate-600 mb-2">Status</div>
            <button className="w-full h-11 border rounded-xl px-3 inline-flex items-center justify-between text-sm">
              All Status <ChevronDown size={18} className="text-slate-400" />
            </button>
          </div>

          <div>
            <div className="text-xs font-bold text-slate-600 mb-2">Payment Method</div>
            <button className="w-full h-11 border rounded-xl px-3 inline-flex items-center justify-between text-sm">
              All Methods <ChevronDown size={18} className="text-slate-400" />
            </button>
          </div>
        </div>

        {/* Table */}
        <div className="mt-5 bg-white rounded-2xl border p-4 overflow-x-auto">
          <div className="font-extrabold mb-3">Payment Transactions</div>

          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-slate-500 border-b">
                <th className="py-3 px-3">Transaction ID</th>
                <th className="py-3 px-3">Customer</th>
                <th className="py-3 px-3">Order ID</th>
                <th className="py-3 px-3">Amount</th>
                <th className="py-3 px-3">Method</th>
                <th className="py-3 px-3">Status</th>
                <th className="py-3 px-3">Date</th>
                <th className="py-3 px-3">Actions</th>
              </tr>
            </thead>
            <tbody>
              {transactions.map((t) => (
                <tr key={t.id} className="border-b last:border-b-0">
                  <td className="py-4 px-3 text-slate-700">#{t.id}</td>
                  <td className="py-4 px-3">
                    <div className="font-bold">{t.customer}</div>
                    <div className="text-xs text-slate-500">{t.phone}</div>
                  </td>
                  <td className="py-4 px-3 text-slate-700">#{t.orderId}</td>
                  <td className="py-4 px-3 font-extrabold">${t.amount}</td>
                  <td className="py-4 px-3 text-slate-700">{t.method}</td>
                  <td className="py-4 px-3"><StatusPill status={t.status} /></td>
                  <td className="py-4 px-3 text-slate-700">{t.date}</td>
                  <td className="py-4 px-3">
                    <button className="text-slate-700 hover:text-slate-900">👁️</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

        </div>
      </div>
    </div>
  );
}