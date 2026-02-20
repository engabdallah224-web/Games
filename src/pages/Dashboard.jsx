import { useEffect, useMemo, useRef, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import Header from "../components/Header";
import Footer from "../components/Footer";
import {
  ArrowLeft,
  Search,
  RefreshCw,
  X,
  Hash,
  Gamepad2,
  User,
  Wallet,
  CreditCard,
  CalendarDays,
  BadgeCheck,
  BadgeX,
  Hourglass,
  Receipt,
  MessageCircle,
  PhoneCall,
} from "lucide-react";

export default function Dashboard() {
  const navigate = useNavigate();
  const location = useLocation();

  const [phone, setPhone] = useState("+252610573693");
  const [joined, setJoined] = useState("10/16/2025");
  const [customerId, setCustomerId] = useState("#7890");

  const [orders, setOrders] = useState([]);
  const [q, setQ] = useState("");

  const [selected, setSelected] = useState(null);
  const [contactOpen, setContactOpen] = useState(false);

  const ordersRef = useRef(null);

  const readStorage = () => {
    setPhone(localStorage.getItem("biriq_phone") || "+252610573693");
    setJoined(localStorage.getItem("biriq_joined") || "10/16/2025");
    setCustomerId(localStorage.getItem("biriq_customerId") || "#7890");
    try {
      const raw = localStorage.getItem("biriq_orders");
      const parsed = raw ? JSON.parse(raw) : [];
      setOrders(Array.isArray(parsed) ? parsed : []);
    } catch {
      setOrders([]);
    }
  };

  useEffect(() => {
    readStorage();
    const onStorage = (e) => {
      if (["biriq_phone", "biriq_joined", "biriq_customerId", "biriq_orders"].includes(e.key)) {
        readStorage();
      }
    };
    window.addEventListener("storage", onStorage);

    const onLocal = () => readStorage();
    window.addEventListener("biriq:refresh", onLocal);

    return () => {
      window.removeEventListener("storage", onStorage);
      window.removeEventListener("biriq:refresh", onLocal);
    };
  }, []);

  // ✅ auto open orders section when coming from checkout
  useEffect(() => {
    const view = new URLSearchParams(location.search).get("view");
    if (view === "orders") {
      setTimeout(() => {
        ordersRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 200);
    }
  }, [location.search]);

  const normalizeStatus = (s) => {
    const st = String(s || "").toLowerCase();
    if (["approved", "success", "done", "dhame", "complete"].some((k) => st.includes(k)))
      return "approved";
    if (["cancel", "canceled", "failed", "joog", "qalad", "rejected"].some((k) => st.includes(k)))
      return "cancel";
    return "pending";
  };

  const sortedRecent = useMemo(() => {
    const list = [...orders];
    const toDate = (v) => {
      const t = Date.parse(v);
      return Number.isFinite(t) ? t : 0;
    };
    list.sort((a, b) => toDate(b.date) - toDate(a.date));
    return list;
  }, [orders]);

  const filteredRecent = useMemo(() => {
    const qx = q.trim().toLowerCase();
    const list = !qx
      ? sortedRecent
      : sortedRecent.filter((o) => {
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
    return list.slice(0, 8);
  }, [sortedRecent, q]);

  const totals = useMemo(() => {
    const toAmount = (v) => Number(String(v || "").replace(/[^0-9.]/g, "")) || 0;
    const totalBalance = orders.reduce((sum, o) => sum + toAmount(o.amount), 0);

    const counts = { pending: 0, approved: 0, cancel: 0 };
    orders.forEach((o) => {
      counts[normalizeStatus(o.status)] += 1;
    });

    return {
      totalOrders: orders.length,
      totalBalance: `$${totalBalance.toFixed(2)}`,
      ...counts,
    };
  }, [orders]);

  return (
    <div className="min-h-screen bg-white">
      <Header />

      <div className="max-w-7xl mx-auto px-4 pt-6 pb-24 md:pb-10">
        {/* top bar */}
        <div className="flex items-center justify-between gap-4">
          <button
            onClick={() => navigate(-1)}
            className="inline-flex items-center gap-2 text-sm font-bold text-slate-700 hover:text-slate-900"
          >
            <ArrowLeft size={18} /> Back
          </button>

          <div className="flex items-center gap-2">
            <div className="relative">
              <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="Search recent orders..."
                className="w-[210px] sm:w-[320px] md:w-[420px] pl-10 pr-3 py-2.5 rounded-2xl bg-slate-100 outline-none focus:ring-4 focus:ring-[#0B1B3A]/10"
              />
            </div>
            <button
              onClick={() => window.dispatchEvent(new Event("biriq:refresh"))}
              className="hidden sm:inline-flex items-center justify-center w-11 h-11 rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-700"
              title="Refresh"
            >
              <RefreshCw size={18} />
            </button>
          </div>
        </div>

        {/* info + overview */}
        <div className="mt-6 grid grid-cols-1 lg:grid-cols-[1fr_360px] gap-6">
          <div className="rounded-3xl bg-slate-50 p-6">
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-2xl bg-[#0B1B3A] flex items-center justify-center text-white">
                  <User size={20} />
                </div>
                <div>
                  <div className="text-xs text-slate-500">Customer Info</div>
                  <div className="text-xl font-black text-slate-900">{customerId}</div>
                </div>
              </div>
              <button
                onClick={() => window.dispatchEvent(new Event("biriq:refresh"))}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-[#0B1B3A] text-white font-black hover:opacity-95"
              >
                <RefreshCw size={18} /> Refresh
              </button>
            </div>

            <div className="mt-5 grid grid-cols-1 sm:grid-cols-3 gap-3">
              <SoftCard icon={<PhoneCall size={18} className="text-[#0B1B3A]" />} label="Phone" value={phone} />
              <SoftCard icon={<CalendarDays size={18} className="text-[#0B1B3A]" />} label="Joined" value={joined} />
              <SoftCard icon={<Hash size={18} className="text-[#0B1B3A]" />} label="Customer ID" value={customerId} />
            </div>

            <div className="mt-5 rounded-3xl bg-white p-5">
              <div className="text-sm font-black text-slate-900">Recent Orders</div>
              <div className="text-sm text-slate-600 mt-1">
                Taabo order si aad u aragto details (topup info).
              </div>
            </div>
          </div>

          <div className="rounded-3xl bg-slate-50 p-6">
            <div className="flex items-center justify-between">
              <div className="text-lg font-black text-slate-900">Overview</div>
              <span className="text-xs font-extrabold text-slate-500">LIVE</span>
            </div>

            <div className="mt-4 grid grid-cols-2 gap-3">
              <Metric icon={<Receipt size={18} />} label="Total Orders" value={String(totals.totalOrders)} />
              <Metric icon={<Wallet size={18} />} label="Total Balance" value={totals.totalBalance} />
              <Metric icon={<Hourglass size={18} />} label="Pending" value={String(totals.pending)} />
              <Metric icon={<BadgeCheck size={18} />} label="Approved" value={String(totals.approved)} />
            </div>

            <div className="mt-3">
              <MetricWide icon={<BadgeX size={18} />} label="Canceled" value={String(totals.cancel)} />
            </div>
          </div>
        </div>

        {/* recent orders */}
        <div ref={ordersRef} className="mt-6 rounded-3xl bg-slate-50 p-6">
          <div className="flex items-start justify-between gap-4">
            <div>
              <div className="text-xl font-black text-slate-900">Recent Orders</div>
              <div className="text-sm text-slate-600 mt-1">
                Game • Order ID • Player ID • Player Name • Total • Payment • Date • Status
              </div>
            </div>

            <button
              onClick={() => setContactOpen(true)}
              className="hidden md:inline-flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-white text-[#0B1B3A] font-black hover:bg-slate-100"
              title="Contact"
            >
              <MessageCircle size={18} /> Contact
            </button>
          </div>

          {filteredRecent.length === 0 ? (
            <div className="mt-6 rounded-3xl bg-white p-10 text-center">
              <div className="mx-auto w-14 h-14 rounded-2xl bg-[#0B1B3A] flex items-center justify-center text-white">
                <Receipt size={22} />
              </div>
              <div className="mt-4 text-lg font-black text-slate-900">No recent orders</div>
              <div className="mt-1 text-sm text-slate-600">
                Markaad order cusub geliso, halkan ayuu kasoo muuqanayaa.
              </div>
            </div>
          ) : (
            <>
              {/* Desktop table */}
              <div className="hidden lg:block mt-5 overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="text-left text-slate-500">
                      <th className="py-3 pr-3">Game</th>
                      <th className="py-3 pr-3">Order ID</th>
                      <th className="py-3 pr-3">Player ID</th>
                      <th className="py-3 pr-3">Player Name</th>
                      <th className="py-3 pr-3">Total</th>
                      <th className="py-3 pr-3">Payment</th>
                      <th className="py-3 pr-3">Date</th>
                      <th className="py-3 pr-3">Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredRecent.map((o, i) => (
                      <tr
                        key={i}
                        onClick={() => setSelected(o)}
                        className="cursor-pointer hover:bg-white"
                      >
                        <td className="py-4 pr-3 font-bold text-slate-900">
                          {o.gameName || o.gameTitle || "—"}
                        </td>
                        <td className="py-4 pr-3 font-extrabold text-slate-900">
                          {o.orderId || "—"}
                        </td>
                        <td className="py-4 pr-3">{o.playerId || "—"}</td>
                        <td className="py-4 pr-3">{o.playerName || "—"}</td>
                        <td className="py-4 pr-3 font-black text-slate-900">{o.amount || "—"}</td>
                        <td className="py-4 pr-3">{o.payMethod || "—"}</td>
                        <td className="py-4 pr-3">{o.date || "—"}</td>
                        <td className="py-4 pr-3">
                          <StatusPill status={normalizeStatus(o.status)} />
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Mobile cards */}
              <div className="lg:hidden mt-5 space-y-3">
                {filteredRecent.map((o, i) => (
                  <button
                    key={i}
                    onClick={() => setSelected(o)}
                    className="w-full text-left rounded-3xl bg-white p-4 hover:bg-slate-100 transition"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <div className="font-black text-slate-900 truncate">
                          {o.orderId || "Order"}
                        </div>
                        <div className="text-xs text-slate-600 mt-1 truncate">
                          Game: {o.gameName || o.gameTitle || "—"} • Player:{" "}
                          {o.playerName || "—"} • ID: {o.playerId || "—"}
                        </div>
                      </div>
                      <StatusPill status={normalizeStatus(o.status)} />
                    </div>

                    <div className="mt-3 grid grid-cols-2 gap-3 text-sm">
                      <KV label="Total" value={o.amount || "—"} strong />
                      <KV label="Payment" value={o.payMethod || "—"} />
                      <KV label="Date" value={o.date || "—"} />
                      <KV label="Topup" value={o.title || o.productTitle || "—"} />
                    </div>
                  </button>
                ))}
              </div>
            </>
          )}
        </div>
      </div>

      {/* Contact modal */}
      {contactOpen && (
        <Modal title="Contact / Support" subtitle="WhatsApp & Call" onClose={() => setContactOpen(false)}>
          <div className="rounded-3xl bg-slate-50 p-5">
            <div className="text-sm font-black text-slate-900">Topup Message</div>
            <div className="text-sm text-slate-600 mt-1">
              Haddii aad u baahan tahay caawimaad, nagala soo xiriir:
            </div>

            <div className="mt-4 space-y-3">
              <a
                className="flex items-center justify-between gap-3 p-4 rounded-3xl bg-white hover:bg-slate-100 transition"
                href="https://wa.me/252616010749"
                target="_blank"
                rel="noreferrer"
              >
                <div className="flex items-center gap-3">
                  <div className="w-11 h-11 rounded-2xl bg-[#0B1B3A] flex items-center justify-center text-white">
                    <MessageCircle size={18} />
                  </div>
                  <div>
                    <div className="font-extrabold text-slate-900">WhatsApp</div>
                    <div className="text-sm text-slate-600">+252 616 010 749</div>
                  </div>
                </div>
                <span className="text-slate-400">↗</span>
              </a>

              <a
                className="flex items-center justify-between gap-3 p-4 rounded-3xl bg-white hover:bg-slate-100 transition"
                href="tel:+252616010749"
              >
                <div className="flex items-center gap-3">
                  <div className="w-11 h-11 rounded-2xl bg-[#0B1B3A] flex items-center justify-center text-white">
                    <PhoneCall size={18} />
                  </div>
                  <div>
                    <div className="font-extrabold text-slate-900">Call</div>
                    <div className="text-sm text-slate-600">+252 616 010 749</div>
                  </div>
                </div>
                <span className="text-slate-400">↗</span>
              </a>
            </div>
          </div>

          <button
            onClick={() => setContactOpen(false)}
            className="mt-4 w-full px-4 py-3 rounded-2xl bg-[#0B1B3A] text-white font-black hover:opacity-95"
          >
            Close
          </button>
        </Modal>
      )}

      {/* Order details modal */}
      {selected && (
        <Modal title="Order Details" subtitle="Topup details for selected order" onClose={() => setSelected(null)}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <Detail icon={<Hash size={18} />} label="Order ID" value={selected.orderId || "—"} />
            <Detail icon={<Gamepad2 size={18} />} label="Game" value={selected.gameName || selected.gameTitle || "—"} />
            <Detail icon={<User size={18} />} label="Player Name" value={selected.playerName || "—"} />
            <Detail icon={<Gamepad2 size={18} />} label="Player ID" value={selected.playerId || "—"} />
            <Detail icon={<Wallet size={18} />} label="Total Balance" value={selected.amount || "—"} />
            <Detail icon={<CreditCard size={18} />} label="Payment Method" value={selected.payMethod || "—"} />
            <Detail icon={<CalendarDays size={18} />} label="Date" value={selected.date || "—"} />

            <div className="md:col-span-2 rounded-3xl bg-white p-5">
              <div className="flex items-center justify-between">
                <div className="text-sm font-black text-slate-900">Status</div>
                <StatusPill status={normalizeStatus(selected.status)} />
              </div>

              <div className="mt-3 flex items-start gap-3">
                <div className="w-11 h-11 rounded-2xl bg-[#0B1B3A] flex items-center justify-center text-white">
                  <Receipt size={18} />
                </div>
                <div className="min-w-0">
                  <div className="text-xs text-slate-500">Topup</div>
                  <div className="font-black text-slate-900 truncate">
                    {selected.title || selected.productTitle || "—"}
                  </div>
                  {selected.senderNumber && (
                    <div className="text-sm text-slate-600 mt-1">
                      Sender: <span className="font-bold">{selected.senderNumber}</span>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>

          <button
            onClick={() => setSelected(null)}
            className="mt-4 w-full px-4 py-3 rounded-2xl bg-[#0B1B3A] text-white font-black hover:opacity-95"
          >
            Done
          </button>
        </Modal>
      )}

      <Footer />
    </div>
  );
}

/* ---- UI bits ---- */
function SoftCard({ icon, label, value }) {
  return (
    <div className="rounded-3xl bg-white p-4">
      <div className="flex items-center gap-3">
        <div className="w-11 h-11 rounded-2xl bg-slate-100 flex items-center justify-center">
          {icon}
        </div>
        <div className="min-w-0">
          <div className="text-xs text-slate-500">{label}</div>
          <div className="font-black text-slate-900 truncate">{value}</div>
        </div>
      </div>
    </div>
  );
}

function Metric({ icon, label, value }) {
  return (
    <div className="rounded-3xl bg-white p-4">
      <div className="flex items-center gap-2 text-slate-600">
        <span className="text-[#0B1B3A]">{icon}</span>
        <span className="text-xs font-extrabold">{label}</span>
      </div>
      <div className="mt-2 text-lg font-black text-slate-900">{value}</div>
    </div>
  );
}

function MetricWide({ icon, label, value }) {
  return (
    <div className="rounded-3xl bg-white p-4 flex items-center justify-between">
      <div className="flex items-center gap-2 text-slate-600">
        <span className="text-[#0B1B3A]">{icon}</span>
        <span className="text-xs font-extrabold">{label}</span>
      </div>
      <div className="text-lg font-black text-slate-900">{value}</div>
    </div>
  );
}

function KV({ label, value, strong }) {
  return (
    <div>
      <div className="text-xs text-slate-500">{label}</div>
      <div className={strong ? "font-black text-slate-900" : "font-extrabold text-slate-900"}>
        {value}
      </div>
    </div>
  );
}

function StatusPill({ status }) {
  const cfg =
    status === "approved"
      ? { bg: "bg-emerald-500/15", text: "text-emerald-700", icon: <BadgeCheck size={16} />, label: "Approved" }
      : status === "cancel"
      ? { bg: "bg-red-500/15", text: "text-red-700", icon: <BadgeX size={16} />, label: "Canceled" }
      : { bg: "bg-amber-500/15", text: "text-amber-800", icon: <Hourglass size={16} />, label: "Pending" };

  return (
    <span className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-black ${cfg.bg} ${cfg.text}`}>
      {cfg.icon} {cfg.label}
    </span>
  );
}

function Modal({ title, subtitle, children, onClose }) {
  return (
    <div className="fixed inset-0 z-[80] flex items-end sm:items-center justify-center">
      <button className="absolute inset-0 bg-black/40" onClick={onClose} aria-label="Close overlay" />
      <div className="relative w-full sm:max-w-2xl bg-white rounded-t-3xl sm:rounded-3xl shadow-xl p-5 sm:p-6 m-0 sm:m-4">
        <div className="flex items-start justify-between gap-3">
          <div>
            <div className="text-lg sm:text-xl font-black text-slate-900">{title}</div>
            {subtitle && <div className="text-sm text-slate-600 mt-1">{subtitle}</div>}
          </div>
          <button
            onClick={onClose}
            className="w-10 h-10 rounded-2xl bg-slate-100 hover:bg-slate-200 flex items-center justify-center"
          >
            <X size={18} />
          </button>
        </div>
        <div className="mt-4">{children}</div>
      </div>
    </div>
  );
}

function Detail({ icon, label, value }) {
  return (
    <div className="rounded-3xl bg-slate-50 p-4">
      <div className="flex items-start gap-3">
        <div className="w-11 h-11 rounded-2xl bg-white flex items-center justify-center text-[#0B1B3A]">
          {icon}
        </div>
        <div className="min-w-0">
          <div className="text-xs text-slate-500">{label}</div>
          <div className="font-black text-slate-900 truncate">{value}</div>
        </div>
      </div>
    </div>
  );
}