import { Star } from "lucide-react";

const testimonials = [
  {
    name: "Axmed Xasan",
    role: "Ciyaaryahan PUBG",
    text:
      "Adeeg aad u fiican! UC-ga waxaan ku helay ilbiriqsiyo gudahood. Runtii waan ku qanacsanahay.",
    img: "https://i.pravatar.cc/100?img=1",
  },
  {
    name: "Sahra Maxamed",
    role: "Free Fire Player",
    text:
      "Taageero degdeg ah iyo adeeg la isku halayn karo. Mar walba halkan ayaan ka iibsadaa.",
    img: "https://i.pravatar.cc/100?img=2",
  },
  {
    name: "Cabdiraxmaan Cali",
    role: "Mobile Legends",
    text:
      "Degdeg, ammaan, oo sahlan. Waa platform-ka ugu fiican top-up-yada.",
    img: "https://i.pravatar.cc/100?img=3",
  },
];

export default function Testimonials() {
  return (
    <section className="bg-gradient-to-b from-[#f5f8ff] to-white py-20">
      <div className="max-w-7xl mx-auto px-4">

        {/* Title */}
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="text-4xl font-extrabold text-slate-900">
            Dadka Ciyaartoyda Ah Ayaa Nagu Kalsoon
          </h2>

          <p className="text-slate-500 mt-3">
            Kumanaan ciyaartoy oo ku qanacsan adeegga Biriq —
            degdeg, ammaan, oo la isku halayn karo.
          </p>
        </div>

        {/* Cards */}
        <div className="mt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">

          {testimonials.map((t, i) => (
            <div
              key={i}
              className="
                group
                relative
                bg-white
                border border-slate-200
                rounded-2xl
                p-7
                shadow-sm
                hover:shadow-xl
                transition
                overflow-hidden
              "
            >

              {/* Gradient hover effect */}
              <div className="
                absolute inset-0
                bg-gradient-to-r
                from-blue-500/0
                via-purple-500/0
                to-blue-500/0
                group-hover:from-blue-500/5
                group-hover:via-purple-500/5
                group-hover:to-blue-500/5
                transition
              " />

              {/* Stars */}
              <div className="flex gap-1 text-yellow-400 relative">
                {[...Array(5)].map((_, s) => (
                  <Star
                    key={s}
                    className="w-5 h-5 fill-yellow-400 drop-shadow-sm"
                  />
                ))}
              </div>

              {/* Text */}
              <p className="text-slate-600 text-sm leading-relaxed mt-5 relative">
                “{t.text}”
              </p>

              {/* Divider */}
              <div className="h-px bg-gradient-to-r from-transparent via-slate-200 to-transparent my-6" />

              {/* User */}
              <div className="flex items-center gap-4 relative">

                {/* Avatar */}
                <div className="
                  w-12 h-12
                  rounded-full
                  ring-2 ring-blue-500/20
                  overflow-hidden
                ">
                  <img
                    src={t.img}
                    alt={t.name}
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Info */}
                <div>
                  {/* NAME — DARK BLUE */}
                  <div className="
                    font-extrabold
                    text-[#0B1E4F]
                    text-sm
                    group-hover:text-blue-700
                    transition
                  ">
                    {t.name}
                  </div>

                  {/* ROLE */}
                  <div className="text-xs text-slate-500">
                    {t.role}
                  </div>
                </div>

              </div>
            </div>
          ))}

        </div>

      </div>
    </section>
  );
}
