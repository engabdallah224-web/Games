import { useMemo, useState } from "react";
import { useNavigate, useParams, useSearchParams } from "react-router-dom";
import { getCategoryById } from "../assets/data/storeData";
import { ArrowLeft, User, Hash } from "lucide-react";

function keyForAccount(categoryId) {
  return `biriq_account_${categoryId}`;
}

export default function AccountPage() {
  const { id } = useParams(); // category id
  const [sp] = useSearchParams();
  const productId = sp.get("product") || "";

  const navigate = useNavigate();
  const category = useMemo(() => getCategoryById(id), [id]);

  const saved = useMemo(() => {
    try {
      const raw = localStorage.getItem(keyForAccount(id));
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  }, [id]);

  const [playerName, setPlayerName] = useState(saved?.playerName || "");
  const [playerId, setPlayerId] = useState(saved?.playerId || "");
  const [error, setError] = useState("");

  if (!category) {
    return (
      <div className="max-w-4xl mx-auto p-6">
        <div className="text-lg font-bold">Category not found</div>
      </div>
    );
  }

  const product = category.products.find((p) => p.id === productId);

  const handleSave = (e) => {
    e.preventDefault();
    setError("");

    if (!playerName.trim()) {
      setError("Please enter player name");
      return;
    }
    if (!playerId.trim() || playerId.trim().length < 4) {
      setError("Please enter valid Player ID");
      return;
    }

    localStorage.setItem(
      keyForAccount(id),
      JSON.stringify({
        categoryId: id,
        categoryTitle: category.title,
        playerName: playerName.trim(),
        playerId: playerId.trim(),
        updatedAt: Date.now(),
      })
    );

    // go checkout
    navigate(`/checkout/${id}?product=${productId}`);
  };

  return (
    <div className="bg-white min-h-screen">
      <div className="max-w-xl mx-auto px-4 py-6">
        <button
          onClick={() => navigate(-1)}
          className="inline-flex items-center gap-2 text-sm text-slate-600 hover:text-slate-900"
        >
          <ArrowLeft size={18} />
          Back
        </button>

        <div className="mt-4 text-center">
          <div className="text-xl font-extrabold text-slate-900">
            Enter your ID
          </div>
          <div className="mt-1 text-sm text-slate-500">
            {category.title} account details
          </div>
        </div>

        {/* Product preview (optional) */}
        {product && (
          <div className="mt-6 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm flex items-center gap-4">
            <img
              src={category.cardImg}
              alt={category.title}
              className="w-14 h-14 rounded-xl object-cover border border-slate-200"
            />
            <div className="flex-1">
              <div className="font-extrabold text-slate-900">
                {category.title} {category.official ? "GLOBAL" : ""}
              </div>
              <div className="text-sm text-slate-500">{product.title}</div>
              <div className="mt-1 font-extrabold text-slate-900">
                ${Number(product.price).toFixed(2)}
              </div>
            </div>
          </div>
        )}

        <form onSubmit={handleSave} className="mt-6 space-y-4">
          <div>
            <label className="text-sm font-bold text-slate-800">
              Player Name
            </label>
            <div className="mt-2 flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 h-11 focus-within:ring-2 focus-within:ring-blue-600">
              <User className="w-5 h-5 text-slate-400" />
              <input
                value={playerName}
                onChange={(e) => setPlayerName(e.target.value)}
                placeholder="Enter player name"
                className="w-full bg-transparent outline-none text-sm"
              />
            </div>
          </div>

          <div>
            <label className="text-sm font-bold text-slate-800">Player ID</label>
            <div className="mt-2 flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 h-11 focus-within:ring-2 focus-within:ring-blue-600">
              <Hash className="w-5 h-5 text-slate-400" />
              <input
                value={playerId}
                onChange={(e) => setPlayerId(e.target.value)}
                placeholder="Enter your ID"
                className="w-full bg-transparent outline-none text-sm"
              />
            </div>
          </div>

          {error && (
            <div className="text-sm font-semibold text-red-600">{error}</div>
          )}

          <button className="w-full h-11 rounded-xl bg-blue-600 hover:bg-blue-700 transition text-white font-extrabold">
            Save & Continue
          </button>

          <div className="text-xs text-slate-500 text-center">
            This will be saved for next time.
          </div>
        </form>
      </div>
    </div>
  );
}