import { useEffect, useMemo, useState } from "react";

const slides = [
  {
    id: 1,
    title: "FAST DELIVERY",
    subtitle: "Instant processing, trusted service",
    cta1: "Top Up Now",
    cta2: "Learn More",
    img: "/banners/1.jpg",
  },
  {
    id: 2,
    title: "TOP-UP NOW",
    subtitle: "PUBG • Free Fire • eFootball",
    cta1: "Shop Now",
    cta2: "Learn More",
    img: "/banners/2.jpg",
  },
  {
    id: 3,
    title: "PAY WITH EVC",
    subtitle: "EVC • E-dahab • Zaad • Jeeb",
    cta1: "View Payments",
    cta2: "Learn More",
    img: "/banners/3.jpg",
  },
  {
    id: 4,
    title: "BEST PRICES",
    subtitle: "Discounts and fast support",
    cta1: "View Categories",
    cta2: "Contact",
    img: "/banners/4.jpg",
  },
  {
    id: 5,
    title: "SAFE SERVICE",
    subtitle: "Trusted delivery, secure orders",
    cta1: "Start Now",
    cta2: "Help Center",
    img: "/banners/5.jpg",
  },
];

export default function HeroCarousel({ onPrimary, onSecondary }) {
  const [i, setI] = useState(0);
  const active = useMemo(() => slides[i], [i]);

  useEffect(() => {
    const t = setInterval(() => setI((x) => (x + 1) % slides.length), 4500);
    return () => clearInterval(t);
  }, []);

  const prev = () => setI((x) => (x - 1 + slides.length) % slides.length);
  const next = () => setI((x) => (x + 1) % slides.length);

  return (
    <div className="bg-[#eef2f5]">
      <section className="max-w-7xl mx-auto px-3 sm:px-4 pt-5 sm:pt-8 pb-4 sm:pb-6">
        <div className="relative">

          {/* ❌ Side previews hidden on mobile */}
          <div className="hidden lg:flex absolute inset-0 items-center justify-between pointer-events-none">
            <div className="w-[20%] h-[320px] rounded-2xl overflow-hidden opacity-40 blur-[2px]">
              <img
                src={slides[(i - 1 + slides.length) % slides.length].img}
                className="w-full h-full object-cover"
                alt=""
              />
            </div>
            <div className="w-[20%] h-[320px] rounded-2xl overflow-hidden opacity-40 blur-[2px]">
              <img
                src={slides[(i + 1) % slides.length].img}
                className="w-full h-full object-cover"
                alt=""
              />
            </div>
          </div>

          {/* Main banner */}
          <div className="relative mx-auto w-full max-w-5xl">
            <div className="rounded-[22px] sm:rounded-[26px] p-[6px] sm:p-[10px] bg-gradient-to-b from-slate-200 via-slate-100 to-slate-300 shadow-[0_20px_60px_rgba(0,0,0,.25)]">
              
              <div className="rounded-[16px] sm:rounded-[20px] overflow-hidden relative">
                
                {/* Image height mobile ↓ */}
                <img
                  src={active.img}
                  className="w-full h-[220px] sm:h-[300px] md:h-[340px] object-cover"
                  alt=""
                />

                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/35 to-black/10" />

                {/* Content */}
                <div className="absolute inset-0 p-4 sm:p-8 flex flex-col justify-center">
                  
                  {/* Title */}
                  <div className="text-white text-xl sm:text-3xl md:text-5xl font-extrabold drop-shadow leading-tight">
                    {active.title}
                  </div>

                  {/* Subtitle */}
                  <div className="mt-2 sm:mt-3 text-white/90 text-xs sm:text-base font-semibold max-w-md">
                    {active.subtitle}
                  </div>

                  {/* Buttons */}
                  <div className="mt-4 sm:mt-6 flex flex-wrap items-center gap-2 sm:gap-3">
                    <button
                      onClick={() => onPrimary?.(active)}
                      className="
                        px-4 sm:px-6
                        py-2 sm:py-3
                        rounded-full
                        bg-yellow-400
                        text-slate-900
                        text-xs sm:text-sm
                        font-extrabold
                        shadow
                        hover:bg-yellow-300
                        transition
                      "
                    >
                      {active.cta1}
                    </button>

                    <button
                      onClick={() => onSecondary?.(active)}
                      className="
                        px-4 sm:px-6
                        py-2 sm:py-3
                        rounded-full
                        bg-white/10
                        text-white
                        text-xs sm:text-sm
                        font-extrabold
                        ring-1 ring-white/20
                        hover:bg-white/15
                        transition
                      "
                    >
                      {active.cta2}
                    </button>
                  </div>
                </div>

                {/* Arrows */}
                <button
                  onClick={prev}
                  className="absolute left-2 sm:left-4 top-1/2 -translate-y-1/2 w-9 h-9 sm:w-11 sm:h-11 rounded-full bg-white/10 ring-1 ring-white/25 text-white hover:bg-white/20 transition"
                >
                  ‹
                </button>

                <button
                  onClick={next}
                  className="absolute right-2 sm:right-4 top-1/2 -translate-y-1/2 w-9 h-9 sm:w-11 sm:h-11 rounded-full bg-white/10 ring-1 ring-white/25 text-white hover:bg-white/20 transition"
                >
                  ›
                </button>

              </div>
            </div>

            {/* Dots */}
            <div className="mt-3 sm:mt-4 flex justify-center gap-2">
              {slides.map((s, idx) => (
                <button
                  key={s.id}
                  onClick={() => setI(idx)}
                  className={`h-[5px] sm:h-[6px] rounded-full transition ${
                    idx === i ? "w-8 sm:w-10 bg-yellow-400" : "w-5 sm:w-6 bg-slate-300"
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
