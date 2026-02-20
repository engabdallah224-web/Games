import { Link, useNavigate, useParams, useSearchParams } from "react-router-dom";
import { useEffect, useMemo, useState } from "react";
import { getCategoryById } from "../assets/data/storeData";

function accountKey(catId) {
  return `biriq_account_${catId}`;
}

export default function CategoryPage() {
  const { id } = useParams();
  const cat = getCategoryById(id);
  const navigate = useNavigate();

  const [sp] = useSearchParams();
  const openAccount = sp.get("account") === "1"; // optional haddii aad rabto link
  const [modalOpen, setModalOpen] = useState(openAccount);

  // saved account
  const [saved, setSaved] = useState(null);

  // modal inputs
  const [playerName, setPlayerName] = useState("");
  const [playerId, setPlayerId] = useState("");
  const [errName, setErrName] = useState("");
  const [errId, setErrId] = useState("");

  // load saved
  useEffect(() => {
    try {
      const raw = localStorage.getItem(accountKey(id));
      setSaved(raw ? JSON.parse(raw) : null);
    } catch {
      setSaved(null);
    }
  }, [id]);

  // if category missing
  if (!cat) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-10">
        <Link to="/" className="text-blue-600 font-semibold">
          ← Back to Home
        </Link>
        <div className="mt-6 font-bold">Category not found</div>
      </div>
    );
  }

  // ✅ PUBG categories check
  const isPubg = cat.id === "pubg-mobile" || cat.id === "pubg-korean";

  const openModal = () => {
    setErrName("");
    setErrId("");
    setPlayerName(saved?.playerName || "");
    setPlayerId(saved?.playerId || "");
    setModalOpen(true);
  };

  const closeModal = () => setModalOpen(false);

  // ✅ Validate Player ID: starts with 5, length 8-12, digits only
  const validate = () => {
    let ok = true;
    setErrName("");
    setErrId("");

    if (!playerName.trim()) {
      setErrName("Fadlan geli magaca player-ka.");
      ok = false;
    }

    const v = String(playerId || "").trim();

    if (!/^\d+$/.test(v)) {
      setErrId("Player ID waa inuu noqdaa tirooyin (digits) kaliya.");
      ok = false;
      return ok;
    }

    if (!v.startsWith("5")) {
      setErrId("Player ID-ga waa inuu ka bilaabmaa 5.");
      ok = false;
      return ok;
    }

    if (v.length < 8) {
      setErrId("Waxaad galisay ID gaaban, iska sax (ugu yaraan 8 digit).");
      ok = false;
      return ok;
    }

    if (v.length > 12) {
      setErrId("Waxaad galisay tiro badan (ugu badnaan 12 digit).");
      ok = false;
      return ok;
    }

    return ok;
  };

  const handleOk = () => {
    if (!validate()) return;

    const data = {
      playerName: playerName.trim(),
      playerId: playerId.trim(),
      updatedAt: Date.now(),
      gameId: cat.id,
      gameTitle: cat.title,
    };

    localStorage.setItem(accountKey(cat.id), JSON.stringify(data));
    setSaved(data);
    setModalOpen(false);
  };

  // ✅ BUY button: must have account first if requiresPlayerId
  const handleBuy = (productId) => {
    if (cat.requiresPlayerId) {
      if (!saved?.playerId) {
        openModal();
        return;
      }
    }
    navigate(`/checkout/${cat.id}?product=${productId}`);
  };

  return (
    <div className="bg-white">
      <div className="max-w-7xl mx-auto px-4 py-6">
        {/* Back */}
        <Link to="/" className="text-slate-700 font-semibold hover:text-blue-600">
          ← Back to Home
        </Link>

        {/* ========================= HEADER CARD ========================= */}
        <div className="mt-4 bg-white border border-slate-200 rounded-2xl p-4 flex items-center gap-4">
          {/* Image */}
          <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-2xl overflow-hidden bg-slate-100 shrink-0 border border-slate-200">
            <img
              src={cat.heroImg}
              alt={cat.title}
              className="w-full h-full object-cover"
              loading="lazy"
            />
          </div>

          {/* Info */}
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2">
              <div className="font-extrabold text-slate-900 truncate text-xl">
                {cat.title} {cat.official ? "GLOBAL" : ""}
              </div>

              {cat.official && (
                <span className="text-[11px] px-2 py-[2px] rounded-full bg-slate-50 border border-slate-200 text-slate-600 font-bold">
                  ✓ Official
                </span>
              )}
            </div>

            {/* ✅ Show saved info OR show Enter ID button */}
            {cat.requiresPlayerId ? (
              saved?.playerId ? (
                <div className="mt-3 text-sm text-slate-700">
                  <div>
                    Player: <span className="font-extrabold">{saved.playerName}</span>
                  </div>
                  <div className="mt-1 flex items-center gap-2">
                    ID: <span className="font-extrabold">({saved.playerId})</span>
                    <button
                      type="button"
                      onClick={openModal}
                      className="text-blue-600 font-extrabold hover:underline"
                    >
                      Change
                    </button>
                  </div>
                </div>
              ) : (
                <button
                  type="button"
                  className="mt-3 w-full sm:w-[520px] h-11 rounded-xl bg-gradient-to-r from-blue-500 to-blue-700 text-white font-extrabold hover:opacity-95 transition"
                  onClick={openModal}
                >
                  Enter Your Player ID Now →
                </button>
              )
            ) : (
              <div className="mt-3 text-sm text-slate-500">
                This game does not require Player ID.
              </div>
            )}
          </div>
        </div>

        {/* ========================= PRODUCTS GRID ========================= */}
        <div className="mt-8 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
          {cat.products.map((p) => (
            <div
              key={p.id}
              className="bg-white border border-slate-200 rounded-2xl p-4 text-center shadow-sm hover:shadow-md transition"
            >
              {/* PUBG UC icon style */}
              {isPubg ? (
                <div className="w-24 h-24 mx-auto rounded-2xl bg-slate-50 border border-slate-200 flex items-center justify-center">
                  <img
                    src="/uc.png"
                    alt="UC"
                    className="w-16 h-16 object-contain"
                    loading="lazy"
                    onError={(e) => {
                      e.currentTarget.style.display = "none";
                    }}
                  />
                </div>
              ) : (
                <div className="aspect-square bg-slate-100 rounded-xl overflow-hidden">
                  <img
                    src={cat.heroImg}
                    alt={p.title}
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                </div>
              )}

              {/* TITLE */}
              <div className="mt-4 font-extrabold text-slate-900 text-[12px] sm:text-sm">
                {p.title}
              </div>

              {/* PRICE */}
              <div className="mt-2 font-extrabold text-orange-500">
                ${Number(p.price).toFixed(2)}
              </div>

              {/* BUY */}
              <button
                type="button"
                className="mt-3 w-full h-9 rounded-lg bg-orange-500 text-white font-extrabold text-sm hover:bg-orange-600 transition"
                onClick={() => handleBuy(p.id)}
              >
                Buy Now
              </button>
            </div>
          ))}
        </div>

        {cat.requiresPlayerId && (
          <div className="mt-6 text-center text-xs text-slate-500">
            ℹ️ Marka hore geli Player Name & Player ID ka hor intaadan iibsan.
          </div>
        )}
      </div>

      {/* ========================= MODAL: Enter ID ========================= */}
      {modalOpen && (
        <div className="fixed inset-0 z-[60] flex items-start justify-center p-4 sm:p-8">
          <div
            className="absolute inset-0 bg-black/50"
            onClick={closeModal}
          />
          <div className="relative w-full max-w-xl bg-white rounded-2xl shadow-2xl border border-slate-200 overflow-hidden">
            {/* Header */}
            <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between">
              <div className="font-extrabold text-slate-900">
                ENTER YOUR PLAYER ID NOW
              </div>
              <button
                className="w-10 h-10 rounded-xl hover:bg-slate-100 flex items-center justify-center"
                onClick={closeModal}
                aria-label="Close"
              >
                ✕
              </button>
            </div>

            {/* Body */}
            <div className="px-6 py-5">
              <div className="grid grid-cols-1 gap-4">
                <div>
                  <label className="text-sm font-bold text-slate-800">
                    Player Name
                  </label>
                  <input
                    value={playerName}
                    onChange={(e) => setPlayerName(e.target.value)}
                    placeholder="Enter Player Name"
                    className="mt-2 w-full h-11 px-4 rounded-xl border border-slate-200 outline-none focus:ring-2 focus:ring-blue-600 text-sm"
                  />
                  {errName && (
                    <div className="mt-2 text-sm font-semibold text-red-600">
                      {errName}
                    </div>
                  )}
                </div>

                <div>
                  <label className="text-sm font-bold text-slate-800">
                    Player ID
                  </label>
                  <div className="mt-2 text-xs text-slate-500">
                    Player ID-ga: bilaabmo <b>5</b> • ugu yaraan <b>8</b> digit • ugu badnaan{" "}
                    <b>12</b> digit
                  </div>
                  <input
                    value={playerId}
                    onChange={(e) => setPlayerId(e.target.value.replace(/\D/g, ""))}
                    placeholder="Enter Player ID"
                    className="mt-2 w-full h-11 px-4 rounded-xl border border-slate-200 outline-none focus:ring-2 focus:ring-blue-600 text-sm"
                    inputMode="numeric"
                  />
                  {errId && (
                    <div className="mt-2 text-sm font-semibold text-red-600">
                      {errId}
                    </div>
                  )}
                </div>

                {/* tip text */}
                <div className="rounded-xl bg-blue-50 border border-blue-100 p-3 text-xs text-blue-700">
                  Please select or fill your Player ID to recharge.
                </div>

                {/* images (optional) */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <img
                    src="/help1.png"
                    alt="help 1"
                    className="w-full rounded-xl border border-slate-200"
                    onError={(e) => (e.currentTarget.style.display = "none")}
                  />
                  <img
                    src="/help2.png"
                    alt="help 2"
                    className="w-full rounded-xl border border-slate-200"
                    onError={(e) => (e.currentTarget.style.display = "none")}
                  />
                </div>

                <button
                  type="button"
                  className="w-full h-11 rounded-xl bg-blue-500 hover:bg-blue-600 transition text-white font-extrabold"
                  onClick={handleOk}
                >
                  OK
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}