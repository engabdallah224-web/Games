import { useState } from "react";
import { RefreshCw, Plus, Pencil, Trash2, Sparkles } from "lucide-react";
import { contentProducts } from "./adminData";

function Badge({ text }) {
  const map = {
    "EXTRA DISCOUNT": "bg-orange-500 text-white",
    "PAYMENT OFFER": "bg-blue-600 text-white",
    "EXTRA BONUS": "bg-red-500 text-white",
  };
  const cls = map[text] || "bg-slate-200 text-slate-700";
  return <span className={"px-3 py-1 rounded-full text-xs font-extrabold " + cls}>{text}</span>;
}

export default function AdminContentManager() {
  const [tab, setTab] = useState("Products");

  const tabs = ["Products (6)", "Banners (3)", "Hero (2)", "How It Works (3)", "Payments (4)"];

  return (
    <div className="space-y-5">
      <div className="flex items-start justify-between gap-4">
        <div>
          <div className="text-2xl font-extrabold flex items-center gap-2">
            <Sparkles className="text-orange-500" />
            Content Manager
          </div>
          <div className="text-sm text-slate-500">
            Manage your landing page content. Changes are saved automatically and appear instantly.
          </div>
        </div>

        <button className="h-10 px-4 rounded-xl bg-slate-100 hover:bg-slate-200 font-extrabold inline-flex items-center gap-2">
          <RefreshCw size={18} />
          Refresh
        </button>
      </div>

      {/* Tabs bar */}
      <div className="bg-white rounded-2xl border shadow-sm p-2">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-2">
          {tabs.map((t) => {
            const key = t.split(" ")[0];
            const active = tab === key;
            return (
              <button
                key={t}
                onClick={() => setTab(key)}
                className={
                  "h-10 rounded-xl font-extrabold text-sm transition " +
                  (active ? "bg-orange-500 text-white shadow" : "bg-white hover:bg-slate-50 text-slate-700")
                }
              >
                {t}
              </button>
            );
          })}
        </div>
      </div>

      {/* Products */}
      <div className="flex items-center justify-between">
        <div className="text-lg font-extrabold">Manage Product Cards</div>
        <button className="h-10 px-4 rounded-xl bg-orange-500 hover:bg-orange-600 text-white font-extrabold inline-flex items-center gap-2">
          <Plus size={18} />
          Add Product
        </button>
      </div>

      <div className="bg-white rounded-2xl border shadow-sm overflow-hidden">
        <div className="px-5 py-4 border-b text-xs font-bold text-slate-500 grid grid-cols-12">
          <div className="col-span-7">PRODUCT</div>
          <div className="col-span-3">BADGE</div>
          <div className="col-span-2 text-right">ACTIONS</div>
        </div>

        {contentProducts.map((p, idx) => (
          <div key={idx} className="px-5 py-4 border-b last:border-b-0 grid grid-cols-12 items-center">
            <div className="col-span-7 flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-slate-100 flex items-center justify-center text-lg">
                🎮
              </div>
              <div className="font-bold text-slate-900">{p.title}</div>
            </div>

            <div className="col-span-3">
              <Badge text={p.badge} />
            </div>

            <div className="col-span-2 flex items-center justify-end gap-2">
              <button className="w-9 h-9 rounded-xl bg-blue-100 text-blue-700 flex items-center justify-center">
                <Pencil size={16} />
              </button>
              <button className="w-9 h-9 rounded-xl bg-red-100 text-red-600 flex items-center justify-center">
                <Trash2 size={16} />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}