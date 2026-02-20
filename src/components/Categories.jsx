import { useNavigate } from "react-router-dom";

// ✅ IMPORT IMAGES
import pubg from "../assets/games/pubg.jpg";
import pubgKorean from "../assets/games/pubg-korean.jpg";
import prime from "../assets/games/prime.jpg";
import growth from "../assets/games/growth.jpg";

// ✅ NEW IMAGES
import freefire from "../assets/games/freefire.jpg";
import efootball from "../assets/games/efootball.jpg";

const categories = [
  // ✅ ORDER sidaad rabto
  {
    id: "pubg-mobile",
    title: "PUBG Mobile",
    img: pubg,
    badge: "PUBG Mobile",
  },

  // ✅ ADDED
  {
    id: "free-fire",
    title: "Free Fire",
    img: freefire,
    badge: "Free Fire",
  },

  // ✅ ADDED
  {
    id: "efootball",
    title: "eFootball",
    img: efootball,
    badge: "eFootball",
  },

  {
    id: "prime-plus",
    title: "Prime & Prime Plus",
    img: prime,
    badge: "Prime & Prime Plus",
  },
  {
    id: "growth-pack",
    title: "Growth Pack",
    img: growth,
    badge: "Growth Pack",
  },
  {
    id: "pubg-korean",
    title: "PUBG Korean",
    img: pubgKorean,
    badge: "PUBG Korean",
  },
];

export default function Categories() {
  const navigate = useNavigate();

  return (
    <section className="bg-white">
      <div className="max-w-7xl mx-auto px-4 py-10">
        <div className="text-center">
          <h2 className="text-3xl md:text-4xl font-extrabold tracking-wide">
            POPULAR GAMES
          </h2>
        </div>

        {/* ✅ Mobile 2 columns + Square cards */}
        <div className="mt-10 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 sm:gap-6">
          {categories.map((c) => (
            <button
              key={c.id}
              type="button"
              onClick={() => navigate(`/category/${c.id}`)}
              className="group text-left"
            >
              <div className="bg-white rounded-xl shadow-md hover:shadow-lg transition overflow-hidden">
                {/* ✅ Square image */}
                <div className="relative aspect-square bg-slate-200 overflow-hidden">
                  <img
                    src={c.img}
                    alt={c.title}
                    className="w-full h-full object-cover object-center group-hover:scale-[1.03] transition duration-300"
                    loading="lazy"
                  />
                </div>

                {/* ✅ Dark blue strip */}
                <div className="px-3 py-2 bg-[#0B1E4F] text-white font-extrabold text-[11px] sm:text-xs tracking-wide flex items-center gap-2">
                  <span>🔥</span>
                  <span className="truncate">{c.badge}</span>
                </div>
              </div>

              <div className="mt-2 text-center font-bold text-[12px] sm:text-sm line-clamp-1">
                {c.title}
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}