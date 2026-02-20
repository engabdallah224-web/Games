import {
  Rocket,
  Headset,
  ShieldCheck,
  CreditCard,
} from "lucide-react";

const items = [
  {
    icon: Rocket,
    title: "Instant Delivery",
    desc: "Receive your gaming credits within seconds. No delays, no waiting.",
  },
  {
    icon: Headset,
    title: "24/7 Premium Support",
    desc: "Our support specialists are available anytime you need assistance.",
  },
  {
    icon: ShieldCheck,
    title: "Trusted Platform",
    desc: "Thousands of gamers rely on our fast and reliable service daily.",
  },
  {
    icon: CreditCard,
    title: "Secure Payments",
    desc: "Advanced encryption ensures your transactions stay protected.",
  },
];

export default function WhyChoose() {
  return (
    <section className="relative bg-gradient-to-b from-slate-50 to-white py-20 overflow-hidden">
      
      {/* Soft background glow */}
      <div className="absolute -top-32 -left-32 w-96 h-96 bg-blue-200 opacity-20 rounded-full blur-3xl"></div>
      <div className="absolute -bottom-32 -right-32 w-96 h-96 bg-purple-200 opacity-20 rounded-full blur-3xl"></div>

      <div className="relative max-w-7xl mx-auto px-6">
        
        {/* Title */}
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="text-4xl font-bold text-slate-800">
            Why Choose <span className="text-blue-600">Biriq</span>?
          </h2>
          <p className="text-slate-500 mt-4 text-base">
            Powerful features crafted for gamers who value speed, security, and reliability.
          </p>
        </div>

        {/* Cards */}
        <div className="mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {items.map((item, i) => {
            const Icon = item.icon;
            return (
              <div
                key={i}
                className="
                  group
                  bg-white/70
                  backdrop-blur-xl
                  border border-slate-200
                  rounded-2xl
                  p-8
                  shadow-sm
                  hover:shadow-xl
                  hover:-translate-y-2
                  transition-all
                  duration-300
                "
              >
                <div
                  className="
                    w-14 h-14
                    rounded-xl
                    bg-gradient-to-br from-blue-500 to-purple-600
                    flex items-center justify-center
                    mb-6
                    shadow-lg
                    group-hover:scale-110
                    transition
                  "
                >
                  <Icon className="w-7 h-7 text-white" />
                </div>

                <h3 className="text-lg font-semibold text-slate-800">
                  {item.title}
                </h3>

                <p className="text-sm text-slate-500 mt-3 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
