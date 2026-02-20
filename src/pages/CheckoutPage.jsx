import { useMemo, useState } from "react";
import { useNavigate, useParams, useSearchParams } from "react-router-dom";
import { getCategoryById } from "../assets/data/storeData";
import { ArrowLeft, ShieldCheck, CreditCard, CheckCircle2 } from "lucide-react";

function accountKey(catId) {
  return `biriq_account_${catId}`;
}
function ordersKey() {
  return "biriq_orders";
}

function generateOrderNumber() {
  // ORD- + 8 digits
  const n = Math.floor(10000000 + Math.random() * 90000000);
  return `ORD-${n}`;
}

export default function CheckoutPage() {
  const { id } = useParams();
  const [sp] = useSearchParams();
  const productId = sp.get("product") || "";

  const navigate = useNavigate();
  const cat = useMemo(() => getCategoryById(id), [id]);
  const product = useMemo(
    () => cat?.products?.find((p) => p.id === productId),
    [cat, productId]
  );

  const savedAccount = useMemo(() => {
    try {
      const raw = localStorage.getItem(accountKey(id));
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  }, [id]);

  const [method, setMethod] = useState("evc"); // evc | card
  const [evcPopup, setEvcPopup] = useState(false);
  const [senderNumber, setSenderNumber] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(null);

  // ✅ NEW: success modal + auto redirect
  const [successModal, setSuccessModal] = useState(false);

  if (!cat || !product) {
    return (
      <div className="max-w-4xl mx-auto p-6">
        <div className="text-lg font-bold">Checkout not found</div>
      </div>
    );
  }

  const requiresAccount = cat.requiresPlayerId;

  const mustHaveAccount = () => {
    if (!requiresAccount) return true;
    return !!(savedAccount?.playerId && savedAccount?.playerName);
  };

  const openPayPopup = () => {
    setError("");
    if (!mustHaveAccount()) {
      setError("Marka hore geli Player Name & Player ID (Enter ID).");
      return;
    }
    if (method === "evc") {
      setSenderNumber("");
      setEvcPopup(true);
      return;
    }
    // card demo
    handleCompletePayment("CARD", "");
  };

  const handleCompletePayment = (payMethod, sender) => {
    const orderNo = generateOrderNumber();

    // ✅ Normalize data for Dashboard/Orders page
    const now = new Date();
    const order = {
      // keys dashboard expects:
      orderId: orderNo,
      playerId: savedAccount?.playerId || null,
      playerName: savedAccount?.playerName || null,
      amount: `$${Number(product.price).toFixed(2)}`,
      payMethod: payMethod,
      date: now.toLocaleDateString(),
      status: "pending", // pending | approved | cancel
      title: product.title,

      // keep old fields (optional, for admin/other pages)
      orderNo,
      createdAt: Date.now(),
      gameId: cat.id,
      gameTitle: cat.title,
      productId: product.id,
      productTitle: product.title,
      amountNumber: Number(product.price),
      currency: "USD",
      senderNumber: sender || null,
    };

    // save orders
    try {
      const raw = localStorage.getItem(ordersKey());
      const arr = raw ? JSON.parse(raw) : [];
      const safeArr = Array.isArray(arr) ? arr : [];
      safeArr.unshift(order);
      localStorage.setItem(ordersKey(), JSON.stringify(safeArr));
    } catch {
      localStorage.setItem(ordersKey(), JSON.stringify([order]));
    }

    // ✅ refresh dashboards in same tab
    window.dispatchEvent(new Event("biriq:refresh"));

    setSuccess(order);
    setEvcPopup(false);

    // ✅ show success modal then redirect to dashboard orders view
    setSuccessModal(true);
    setTimeout(() => {
      // dashboard should read ?view=orders and open/scroll orders
      navigate("/dashboard?view=orders", { replace: true });
    }, 1100);
  };

  const submitEvc = () => {
    setError("");

    const v = senderNumber.trim();
    if (!/^\d+$/.test(v) || v.length < 6) {
      setError("Fadlan geli number-ka lacagta ka direysid (digits only).");
      return;
    }
    handleCompletePayment("EVC/JEEB/SAHAL", v);
  };

  return (
    <div className="bg-white min-h-screen">
      <div className="max-w-xl mx-auto px-4 py-6">
        {/* Top */}
        <div className="flex items-center justify-between">
          <button
            onClick={() => navigate(-1)}
            className="w-10 h-10 rounded-xl hover:bg-slate-100 flex items-center justify-center"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div className="font-extrabold text-slate-900">Checkout</div>
          <div className="w-10 h-10" />
        </div>

        {/* Product */}
        <div className="mt-5 rounded-2xl bg-gradient-to-b from-[#0D3D97] to-[#0B2E73] text-white p-4 shadow-lg">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-xl bg-white/15 border border-white/20 overflow-hidden">
              <img src={cat.cardImg} alt={cat.title} className="w-full h-full object-cover" />
            </div>
            <div className="flex-1">
              <div className="font-extrabold">
                {cat.title} {cat.official ? "GLOBAL" : ""}
              </div>
              <div className="text-sm text-white/80">{product.title}</div>
              <div className="mt-1 text-lg font-extrabold">
                ${Number(product.price).toFixed(2)}
              </div>
            </div>
          </div>
        </div>

        {/* Game account */}
        {requiresAccount && (
          <div className="mt-5 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
            <div className="text-sm font-extrabold text-slate-900">Game Account</div>

            {savedAccount?.playerId ? (
              <div className="mt-2 text-sm text-slate-700">
                <div>
                  Player: <span className="font-extrabold">{savedAccount.playerName}</span>
                </div>
                <div className="mt-1">
                  ID: <span className="font-extrabold">({savedAccount.playerId})</span>{" "}
                  <button
                    onClick={() => navigate(`/category/${cat.id}?account=1`)}
                    className="ml-2 text-blue-600 font-extrabold hover:underline"
                  >
                    Change
                  </button>
                </div>
              </div>
            ) : (
              <div className="mt-2 text-sm text-red-600 font-semibold">
                Player ID lama helin. Fadlan ku noqo Enter ID.
              </div>
            )}
          </div>
        )}

        {/* Payment methods */}
        <div className="mt-6 text-sm font-extrabold text-slate-900">
          Select Payment Method
        </div>

        <button
          type="button"
          onClick={() => setMethod("evc")}
          className={`mt-3 w-full rounded-2xl border p-4 text-left transition ${
            method === "evc"
              ? "border-blue-600 bg-blue-50"
              : "border-slate-200 bg-white hover:bg-slate-50"
          }`}
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-green-100 flex items-center justify-center">
              <ShieldCheck className="w-5 h-5 text-green-700" />
            </div>
            <div className="flex-1">
              <div className="font-extrabold text-slate-900">EVC / JEEB / SAHAL</div>
              <div className="text-xs text-slate-500">Fast & secure payment</div>
            </div>
            {method === "evc" && (
              <div className="w-7 h-7 rounded-full bg-blue-600 flex items-center justify-center">
                <CheckCircle2 className="w-5 h-5 text-white" />
              </div>
            )}
          </div>
        </button>

        <button
          type="button"
          onClick={() => setMethod("card")}
          className={`mt-3 w-full rounded-2xl border p-4 text-left transition ${
            method === "card"
              ? "border-blue-600 bg-blue-50"
              : "border-slate-200 bg-white hover:bg-slate-50"
          }`}
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-slate-100 flex items-center justify-center">
              <CreditCard className="w-5 h-5 text-slate-700" />
            </div>
            <div className="flex-1">
              <div className="font-extrabold text-slate-900">Card (Visa / MasterCard)</div>
              <div className="text-xs text-slate-500">Fast & secure payment</div>
            </div>
            {method === "card" && (
              <div className="w-7 h-7 rounded-full bg-blue-600 flex items-center justify-center">
                <CheckCircle2 className="w-5 h-5 text-white" />
              </div>
            )}
          </div>
        </button>

        {error && <div className="mt-4 text-sm font-semibold text-red-600">{error}</div>}

        {/* Pay button */}
        <button
          onClick={openPayPopup}
          className="mt-6 w-full h-12 rounded-xl bg-blue-600 hover:bg-blue-700 transition text-white font-extrabold"
        >
          Pay Now (WAAFI)
        </button>

        {/* Success (details box) */}
        {success && (
          <div className="mt-6 rounded-2xl border border-green-200 bg-green-50 p-4">
            <div className="text-green-700 font-extrabold text-lg">
              Hambalyo! Waxaad ku guuleysatay dalabkaaga 🎉
            </div>
            <div className="mt-2 text-sm text-slate-700">
              <div>
                <span className="text-slate-500">Order Number:</span>{" "}
                <span className="font-extrabold">{success.orderNo}</span>
              </div>
              <div className="mt-1">
                <span className="text-slate-500">Game:</span>{" "}
                <span className="font-extrabold">{success.gameTitle}</span>
              </div>
              <div className="mt-1">
                <span className="text-slate-500">Package:</span>{" "}
                <span className="font-extrabold">{success.productTitle}</span>
              </div>
              <div className="mt-1">
                <span className="text-slate-500">Amount:</span>{" "}
                <span className="font-extrabold">
                  ${Number(product.price).toFixed(2)}
                </span>
              </div>
              {success.senderNumber && (
                <div className="mt-1">
                  <span className="text-slate-500">Sender Number:</span>{" "}
                  <span className="font-extrabold">{success.senderNumber}</span>
                </div>
              )}
              <div className="mt-2 text-xs text-slate-500">
                Dalabkaaga waa la diiwaan geliyey. Fadlan sug xaqiijin (Status: Pending).
              </div>
            </div>
          </div>
        )}
      </div>

      {/* ================= Popup EVC ================= */}
      {evcPopup && (
        <div className="fixed inset-0 z-[70] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/50" onClick={() => setEvcPopup(false)} />
          <div className="relative w-full max-w-md bg-white rounded-2xl border border-slate-200 shadow-2xl overflow-hidden">
            <div className="px-5 py-4 border-b border-slate-200 flex items-center justify-between">
              <div className="font-extrabold text-slate-900">EVC / JEEB / SAHAL</div>
              <button
                onClick={() => setEvcPopup(false)}
                className="w-10 h-10 rounded-xl hover:bg-slate-100 flex items-center justify-center"
              >
                ✕
              </button>
            </div>

            <div className="px-5 py-5">
              <div className="text-sm text-slate-700 font-semibold">
                Geli number-ka lacagta aad ka direyso:
              </div>
              <input
                value={senderNumber}
                onChange={(e) => setSenderNumber(e.target.value.replace(/\D/g, ""))}
                placeholder="61xxxxxxx / 65xxxxxxx ..."
                className="mt-3 w-full h-11 px-4 rounded-xl border border-slate-200 outline-none focus:ring-2 focus:ring-blue-600 text-sm"
                inputMode="numeric"
              />

              {error && <div className="mt-3 text-sm font-semibold text-red-600">{error}</div>}

              <button
                onClick={submitEvc}
                className="mt-5 w-full h-11 rounded-xl bg-blue-600 hover:bg-blue-700 transition text-white font-extrabold"
              >
                Confirm Payment
              </button>

              <div className="mt-3 text-xs text-slate-500">
                Demo: Markaad confirm sameyso, order number ayaa lagu siinayaa.
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ✅ NEW Success Modal */}
      {successModal && (
        <div className="fixed inset-0 z-[90] flex items-end sm:items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/40" />
          <div className="relative w-full max-w-md bg-white rounded-2xl border border-slate-200 shadow-2xl p-5">
            <div className="text-lg font-extrabold text-slate-900">
              ✅ Macmiil order-kaaga waa guuleystay
            </div>
            <div className="mt-2 text-sm text-slate-600">
              Hadda waxaa lagugu wareejinayaa Dashboard-ka (Orders)…
            </div>
          </div>
        </div>
      )}
    </div>
  );
}