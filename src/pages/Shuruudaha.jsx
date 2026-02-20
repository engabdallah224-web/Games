import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Header from "../components/Header";
import Footer from "../components/Footer";

const sections = [
  {
    id: 1,
    title: "Gud Ahaan",
    bullets: [
      "Ku soo dhawoow Biriq Store. Adeeggan waxa uu kuu sahlayaa inaad si fudud u iibsato UC/Diamonds.",
      "Markaad adeegga isticmaalayso, waxaad ogolaanaysaa shuruudahan.",
    ],
  },
  {
    id: 2,
    title: "Iibsashada",
    bullets: [
      "Iibso adigoo gelinaya Player ID/Username sax ah.",
      "Xog khaldan oo aad geliso (ID/Username) mas’uuliyaddeeda adiga ayay kugu noqonaysaa.",
      "UC/Diamonds waxa lagu shubaa account-ka aad bixisay.",
    ],
  },
  {
    id: 3,
    title: "Bixinta Lacagta",
    bullets: [
      "Waxaan aqbalnaa: EVC Plus, Zaad, Sahal, E-dahab, (iyo kuwo kale haddii la heli karo).",
      "Bixinta kadib, order-kaagu wuu soconayaa.",
      "Haddii payment-ku fashilmo, fadlan dib u hubi ama nala soo xiriir.",
    ],
  },
  {
    id: 4,
    title: "Celinta Lacagta",
    bullets: [
      "Celinta lacagta waxay ku xirnaan kartaa xaaladda order-ka (haddii la shubay/aan la shubin).",
      "Haddii khalad ka dhacay dhinaceenna oo aan la shubin, lacag celin waa suurtagal.",
      "Haddii aad bixiso xog khaldan, lacag celin badanaa ma shaqeyso.",
    ],
  },
  {
    id: 5,
    title: "Mas’uuliyadda",
    bullets: [
      "Biriq Store mas’uul kama aha xog khaldan oo uu customer-ku bixiyo.",
      "Waxaan ku dadaalaynaa adeeg degdeg ah, balse mararka qaar dib u dhac yar wuu dhici karaa.",
    ],
  },
  {
    id: 6,
    title: "Xogta Gaarka ah",
    bullets: [
      "Waxaan ilaalinaa xogtaada gaarka ah, mana bixino cid kale.",
      "Xogtaada waxaa loo adeegsadaa kaliya fulinta order-ka iyo taageerada.",
    ],
  },
  {
    id: 7,
    title: "Wax ka Beddelka Shuruudaha",
    bullets: [
      "Biriq Store waxa uu xaq u leeyahay inuu mar walba wax ka beddelo shuruudahan.",
      "Isbeddel kasta wuxuu dhaqan galayaa marka la daabaco.",
    ],
  },
  {
    id: 8,
    title: "La Xiriir",
    bullets: ["WhatsApp: +252 (616) 010-749", "Email: support@biriq.com", "Goob: Muqdisho, Soomaaliya"],
  },
];

export default function Shuruudaha() {
  const [openId, setOpenId] = useState(1);
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-[#06172a]">
      <Header />

      {/* Body */}
      <div className="py-10">
        <div className="max-w-3xl mx-auto px-4">
          {/* Card */}
          <div className="rounded-3xl overflow-hidden shadow-2xl bg-[#071f36] border border-white/10">
            {/* Top header */}
            <div className="px-6 sm:px-8 py-10 border-b border-white/10">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                    Shuruudaha Adeegga
                  </h1>
                  <p className="text-white/60 text-sm mt-2">Biriq Store — Terms & Conditions</p>
                </div>

                {/* small badge */}
                <div className="hidden sm:flex items-center gap-2 rounded-2xl px-4 py-2 bg-white/5 border border-white/10">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#0b3b73]" />
                  <span className="text-white/70 text-sm font-semibold">Dark Blue Theme</span>
                </div>
              </div>

              {/* subtle accent line */}
              <div className="mt-6 h-1 w-24 rounded-full bg-[#0b3b73]" />
            </div>

            {/* Content */}
            <div className="p-5 sm:p-8 space-y-4">
              {sections.map((s) => {
                const isOpen = openId === s.id;

                return (
                  <div
                    key={s.id}
                    className={[
                      "rounded-2xl border transition overflow-hidden",
                      isOpen ? "border-[#0b3b73] bg-white/5" : "border-white/10 bg-white/[0.03]",
                    ].join(" ")}
                  >
                    <button
                      onClick={() => setOpenId(isOpen ? 0 : s.id)}
                      className="w-full flex items-center justify-between gap-4 px-4 sm:px-6 py-5 text-left"
                      aria-expanded={isOpen}
                    >
                      <div className="flex items-center gap-3">
                        <div
                          className={[
                            "w-9 h-9 rounded-xl flex items-center justify-center text-sm font-extrabold",
                            isOpen ? "bg-[#0b3b73] text-white" : "bg-white/5 text-white/80 border border-white/10",
                          ].join(" ")}
                        >
                          {s.id}
                        </div>

                        <div>
                          <div className="font-extrabold text-white">{s.title}</div>
                          <div className="text-xs text-white/50 mt-0.5">
                            Riix si aad u {isOpen ? "xirto" : "furto"}
                          </div>
                        </div>
                      </div>

                      <div
                        className={[
                          "w-10 h-10 rounded-xl grid place-items-center border transition",
                          isOpen ? "bg-[#0b3b73] border-[#0b3b73]" : "bg-white/5 border-white/10",
                        ].join(" ")}
                      >
                        <span className="text-white font-black text-lg leading-none">
                          {isOpen ? "–" : "+"}
                        </span>
                      </div>
                    </button>

                    {isOpen && (
                      <div className="px-5 sm:px-6 pb-6">
                        <div className="h-px bg-white/10 mb-4" />
                        <ul className="space-y-3 text-sm text-white/75">
                          {s.bullets.map((b, idx) => (
                            <li key={idx} className="flex gap-3">
                              <span className="mt-2 w-1.5 h-1.5 rounded-full bg-[#0b3b73] shrink-0" />
                              <span>{b}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                );
              })}

              {/* Buttons */}
              <div className="pt-5 grid grid-cols-1 sm:grid-cols-2 gap-3">
                <button
                  onClick={() => navigate(-1)}
                  className="w-full bg-white/5 hover:bg-white/10 transition text-white font-bold py-3.5 rounded-2xl border border-white/10"
                >
                  ⟵ Back
                </button>

                <button
                  onClick={() => navigate("/")}
                  className="w-full bg-[#0b3b73] hover:opacity-90 transition text-white font-extrabold py-3.5 rounded-2xl"
                >
                  Ku Noqo Home
                </button>
              </div>

              <p className="text-center text-xs text-white/45 pt-2">
                Haddii aad wax su’aal ah qabto, fadlan nala soo xiriir.
              </p>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}