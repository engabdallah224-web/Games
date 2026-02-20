import { useState } from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";

const sections = [
  {
    id: 1,
    title: "Marka aan lacagta ku arko",
    color: "green",
    bullets: [
      "Waxaan ku celin karnaa lacagta hadii:",
      "Adeegga (UC, Diamonds) kuwaas oo aan la guhabsan lacagta dib u noqon.",
      "Haddii lacagta la celiya kadib adeegga aan ku dhicin.",
    ],
  },
  {
    id: 2,
    title: "Marka aan lacagta ku sameyn",
    color: "red",
    bullets: [
      "Lacagta waa inaad bixisaa si buuxda",
      "Waxaad xaq u yeelan doontaa dib u celinta.",
      "Haddii lacagta aysan ka dhicin, markaas si degdeg ah u hubi ama nala soo xiriir.",
    ],
  },
  {
    id: 3,
    title: "Sida lacagta loogu soo celiyo",
    color: "blue",
    bullets: [
      "Lacagta waxa lagu soo celin karaa iyadoo loo isticmaalayo EVC (ZAAD, Sahal iwm).",
      "Waxa jira xaddiga lacagta ee aan dib ugu celin karno.",
    ],
  },
  {
    id: 4,
    title: "Sida aad u codsan karto refund",
    color: "yellow",
    bullets: [
      "Refund waxaa lagu codsan karaa haddii aan adeeggu dhacayn.",
      "Xogtaada waxaa lagu xaqiijin doonaa si sax ah ka hor intaan la bixin.",
    ],
  },
  {
    id: 5,
    title: "La Xiriir",
    color: "teal",
    bullets: [
      "WhatsApp: +252 (616) 010-749",
      "Email: support@biriq.com",
      "Goob: Muqdisho, Soomaaliya",
    ],
  },
];

const colorMap = {
  green: { ring: "border-green-300", badge: "bg-green-600", bg: "bg-green-50", text: "text-green-700" },
  red: { ring: "border-red-300", badge: "bg-red-600", bg: "bg-red-50", text: "text-red-700" },
  blue: { ring: "border-blue-300", badge: "bg-blue-600", bg: "bg-blue-50", text: "text-blue-700" },
  yellow: { ring: "border-yellow-300", badge: "bg-yellow-600", bg: "bg-yellow-50", text: "text-yellow-700" },
  teal: { ring: "border-teal-300", badge: "bg-teal-600", bg: "bg-teal-50", text: "text-teal-700" },
};

export default function LacagCelinta() {
  const [openId, setOpenId] = useState(1);
  return (
    <div>
      <Header />
      <div className="bg-[#eef2f5] py-10">
        <div className="max-w-xl mx-auto px-4">
          <div className="rounded-2xl overflow-hidden shadow bg-white">
            <div className="bg-gradient-to-r from-green-600 to-blue-600 text-white text-center py-10">
              <h1 className="text-2xl font-extrabold">Sharuudaha Lacag Celinta</h1>
              <p className="text-white/80 text-sm mt-1">Biriq Store</p>
            </div>

            <div className="p-5 sm:p-7 space-y-4">
              {sections.map((s) => {
                const c = colorMap[s.color] || colorMap.blue;
                const isOpen = openId === s.id;

                return (
                  <div key={s.id} className={`rounded-xl border ${c.ring} ${c.bg} overflow-hidden`}>
                    <button
                      onClick={() => setOpenId(isOpen ? 0 : s.id)}
                      className="w-full flex items-center justify-between gap-3 px-4 py-4 text-left"
                      aria-expanded={isOpen}
                    >
                      <div className="flex items-center gap-3">
                        <div className={`w-8 h-8 rounded-full ${c.badge} text-white font-extrabold flex items-center justify-center text-sm`}>
                          {s.id}
                        </div>
                        <div className="font-bold text-slate-900">{s.title}</div>
                      </div>

                      <div className={`text-sm font-bold ${c.text}`}>{isOpen ? "—" : "+"}</div>
                    </button>

                    {isOpen && (
                      <div className="px-5 pb-4">
                        <ul className="list-disc pl-5 space-y-2 text-sm text-slate-700">
                          {s.bullets.map((b, idx) => (
                            <li key={idx}>{b}</li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                );
              })}

              <div className="pt-4 flex gap-3">
                <button
                  className="flex-1 bg-white border border-slate-200 hover:bg-slate-50 transition text-slate-800 font-bold py-3 rounded-xl"
                  onClick={() => window.history.back()}
                >
                  ⟵ Back
                </button>

                <button
                  className="flex-1 bg-orange-500 hover:bg-orange-600 transition text-white font-bold py-3 rounded-xl"
                  onClick={() => window.location.href = "/"}
                >
                  Ku Noqo Home
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}
