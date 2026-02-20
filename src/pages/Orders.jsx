import { useEffect, useMemo, useState } from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";

export default function Orders() {
  const [orders, setOrders] = useState([]);
  const [q, setQ] = useState("");

  const readOrders = () => {
    try {
      const raw = localStorage.getItem("biriq_orders");
      const parsed = raw ? JSON.parse(raw) : [];
      setOrders(Array.isArray(parsed) ? parsed : []);
    } catch {
      setOrders([]);
    }
  };

  useEffect(() => {
    readOrders();
    const onStorage = (e) => {
      if (e.key === "biriq_orders") readOrders();
    };
    window.addEventListener("storage", onStorage);

    const onLocal = () => readOrders();
    window.addEventListener("biriq:refresh", onLocal);

    return () => {
      window.removeEventListener("storage", onStorage);
      window.removeEventListener("biriq:refresh", onLocal);
    };
  }, []);

  const filtered = useMemo(() => {
    const qx = q.trim().toLowerCase();
    if (!qx) return orders;

    return orders.filter((o) => {
      const blob = [
        o.orderId,
        o.gameName,
        o.gameTitle,
        o.playerId,
        o.playerName,
        o.payMethod,
        o.amount,
        o.date,
        o.status,
        o.title,
      ]
        .filter(Boolean)
        .join(" ")
        .toLowerCase();
      return blob.includes(qx);
    });
  }, [orders, q]);

  return (
    <div className="min-h-screen bg-white">
      <Header />

      <div className="max-w-6xl mx-auto px-4 py-8 pb-24 md:pb-10">
        <div className="flex items-center justify-between gap-4">
          <button
            onClick={() => window.history.back()}
            className="text-sm font-bold text-slate-700 hover:text-slate-900"
          >
            ← Back
          </button>

          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search orders..."
            className="w-[220px] sm:w-[360px] px-4 py-2.5 rounded-2xl bg-slate-100 outline-none focus:ring-4 focus:ring-[#0B1B3A]/10"
          />
        </div>

        <div className="mt-6 rounded-3xl bg-slate-50 p-6">
          <div className="text-xl font-black text-slate-900">All Orders</div>
          <div className="text-sm text-slate-600 mt-1">
            Game • Order ID • Player • Amount • Payment • Date • Status
          </div>

          {filtered.length === 0 ? (
            <div className="mt-6 rounded-3xl bg-white p-10 text-center">
              <div className="text-lg font-black text-slate-900">No orders found</div>
              <div className="text-sm text-slate-600 mt-1">
                localStorage key: <span className="font-bold">biriq_orders</span>
              </div>
            </div>
          ) : (
            <div className="mt-5 space-y-3">
              {filtered.map((o, idx) => (
                <div key={idx} className="rounded-3xl bg-white p-4">
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <div className="font-black text-slate-900 truncate">
                        {o.orderId}
                      </div>
                      <div className="text-xs text-slate-600 mt-1 truncate">
                        Game: <span className="font-bold">{o.gameName || o.gameTitle || "-"}</span>
                        {" • "}
                        Player: <span className="font-bold">{o.playerName || "-"}</span>
                        {" • "}
                        ID: <span className="font-bold">{o.playerId || "-"}</span>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="font-black text-slate-900">{o.amount}</div>
                      <div className="text-xs text-slate-500 mt-1">{o.date}</div>
                    </div>
                  </div>

                  <div className="mt-3 grid grid-cols-2 sm:grid-cols-4 gap-3 text-sm">
                    <Info label="Topup" value={o.title || o.productTitle || "-"} />
                    <Info label="Payment" value={o.payMethod || "-"} />
                    <Info label="Status" value={String(o.status || "-")} />
                    <Info label="Sender" value={o.senderNumber || "-"} />
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      <Footer />
    </div>
  );
}

function Info({ label, value }) {
  return (
    <div className="rounded-2xl bg-slate-50 p-3">
      <div className="text-xs text-slate-500">{label}</div>
      <div className="font-bold text-slate-900 truncate">{value}</div>
    </div>
  );
}