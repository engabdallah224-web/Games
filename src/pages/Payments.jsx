import { useState } from "react";

const API_BASE = "http://localhost:5000";

export default function Payments() {
  const [phone, setPhone] = useState("");
  const [amount, setAmount] = useState("");
  const [description, setDescription] = useState("Biriq Store Payment");
  const [loading, setLoading] = useState(false);
  const [msg, setMsg] = useState("");

  const payNow = async () => {
    setMsg("");

    const cleanPhone = phone.trim();
    const numAmount = Number(amount);

    if (!/^\d+$/.test(cleanPhone) || cleanPhone.length < 6) {
      setMsg("Fadlan geli number sax ah (digits only).");
      return;
    }
    if (!numAmount || numAmount <= 0) {
      setMsg("Fadlan geli amount sax ah.");
      return;
    }

    try {
      setLoading(true);

      const res = await fetch(`${API_BASE}/api/payment/pay`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          amount: numAmount,
          phone: cleanPhone,
          description: description || "Biriq Store Payment",
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        setMsg(data?.error || "Payment initiation failed.");
        setLoading(false);
        return;
      }

      // ✅ Backend returns paymentUrl (if you added it)
      if (data.paymentUrl) {
        window.location.href = data.paymentUrl;
        return;
      }

      // 🔎 If no paymentUrl, show response in console for debugging
      console.log("Pay API Response:", data);
      setMsg("WaafiPay response ma wadan paymentUrl. Fiiri console.");
    } catch (err) {
      console.error(err);
      setMsg("Network error. Hubi backend inuu socdo (5000).");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-md mx-auto px-4 py-8">
        <h1 className="text-2xl font-extrabold text-slate-900">Payments (WaafiPay)</h1>
        <p className="mt-1 text-sm text-slate-600">
          Tijaabi payment API: frontend → backend → WaafiPay redirect
        </p>

        <div className="mt-6 space-y-4">
          <div>
            <label className="text-sm font-bold text-slate-700">Phone (payer)</label>
            <input
              value={phone}
              onChange={(e) => setPhone(e.target.value.replace(/\D/g, ""))}
              placeholder="25261xxxxxxx"
              className="mt-2 w-full h-11 px-4 rounded-xl border border-slate-200 outline-none focus:ring-2 focus:ring-blue-600"
              inputMode="numeric"
            />
          </div>

          <div>
            <label className="text-sm font-bold text-slate-700">Amount (USD)</label>
            <input
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              placeholder="1"
              className="mt-2 w-full h-11 px-4 rounded-xl border border-slate-200 outline-none focus:ring-2 focus:ring-blue-600"
              inputMode="decimal"
            />
          </div>

          <div>
            <label className="text-sm font-bold text-slate-700">Description</label>
            <input
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Biriq Store Payment"
              className="mt-2 w-full h-11 px-4 rounded-xl border border-slate-200 outline-none focus:ring-2 focus:ring-blue-600"
            />
          </div>

          {msg && (
            <div className="text-sm font-semibold text-red-600">
              {msg}
            </div>
          )}

          <button
            onClick={payNow}
            disabled={loading}
            className={`w-full h-12 rounded-xl text-white font-extrabold transition ${
              loading ? "bg-slate-400" : "bg-blue-600 hover:bg-blue-700"
            }`}
          >
            {loading ? "Processing..." : "Pay Now (WAAFI)"}
          </button>

          <div className="text-xs text-slate-500">
            Backend: <span className="font-bold">{API_BASE}</span> • Endpoint:{" "}
            <span className="font-bold">/api/payment/pay</span>
          </div>
        </div>
      </div>
    </div>
  );
}