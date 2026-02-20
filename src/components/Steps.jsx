import { Gamepad2, User, CreditCard } from "lucide-react";

const steps = [
  {
    icon: Gamepad2,
    num: "01",
    title: "Choose Your Game",
    desc: "Select from our wide catalog of popular games",
  },
  {
    icon: User,
    num: "02",
    title: "Enter Player ID",
    desc: "Provide your in-game username or player ID",
  },
  {
    icon: CreditCard,
    num: "03",
    title: "Pay & Receive",
    desc: "Complete secure payment and get instant delivery",
  },
];

export default function Steps() {
  return (
    <section className="bg-gradient-to-b from-[#f5f8ff] to-white py-20">
      <div className="max-w-7xl mx-auto px-4">
        {/* Title */}
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="text-4xl font-extrabold text-[#0B1E4F]">
            Simple 3-Step Process
          </h2>
          <p className="text-slate-500 text-sm mt-3">
            Get your gaming credits in just minutes with our streamlined process
          </p>
        </div>

        {/* Cards */}
        <div className="mt-14 grid grid-cols-1 md:grid-cols-3 gap-8">
          {steps.map((step, i) => {
            const Icon = step.icon;
            return (
              <div
                key={i}
                className="
                  group
                  relative
                  bg-white
                  border border-slate-200
                  rounded-2xl
                  p-8
                  text-center
                  shadow-sm
                  hover:shadow-xl
                  hover:-translate-y-1
                  transition
                  overflow-hidden
                "
              >
                {/* Gradient Hover Effect */}
                <div
                  className="
                    absolute inset-0
                    bg-gradient-to-r
                    from-blue-500/0
                    via-purple-500/0
                    to-blue-500/0
                    group-hover:from-blue-500/5
                    group-hover:via-purple-500/5
                    group-hover:to-blue-500/5
                    transition
                  "
                />

                {/* Icon */}
                <div
                  className="
                    w-16 h-16
                    mx-auto
                    rounded-full
                    bg-gradient-to-br
                    from-blue-500
                    to-indigo-600
                    flex items-center justify-center
                    mb-4
                    group-hover:scale-110
                    transition
                  "
                >
                  <Icon className="w-8 h-8 text-white" />
                </div>

                {/* Step Number */}
                <div className="text-blue-600 font-bold text-sm">
                  {step.num}
                </div>

                {/* Title */}
                <h3 className="font-extrabold mt-2 text-[#0B1E4F] group-hover:text-blue-700 transition">
                  {step.title}
                </h3>

                {/* Description */}
                <p className="text-xs text-slate-500 mt-2">
                  {step.desc}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
