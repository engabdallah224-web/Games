import {
  CreditCard,
  Wallet,
  Smartphone,
  Zap,
  CheckCircle2,
} from "lucide-react";

const methods = [
  {
    icon: CreditCard,
    title: "Credit/Debit Card",
    desc: "Visa, Mastercard, American Express",
  },
  {
    icon: Wallet,
    title: "Digital Wallets",
    desc: "PayPal, Apple Pay, Google Pay",
  },
  {
    icon: Smartphone,
    title: "Mobile Payment",
    desc: "Direct carrier billing, SMS pay",
  },
  {
    icon: Zap,
    title: "Instant Transfer",
    desc: "Bank transfers, Wire payments",
  },
];

export default function Payments() {
  return (
    <section className="bg-gradient-to-b from-[#f5f8ff] to-white py-20">
      <div className="max-w-7xl mx-auto px-4">

        {/* Title */}
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="text-4xl font-extrabold text-[#0B1E4F]">
            Multiple Payment Methods
          </h2>

          <p className="text-slate-500 mt-3">
            Choose from multiple secure payment options for your convenience
          </p>
        </div>

        {/* Payment Cards */}
        <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {methods.map((m, i) => {
            const Icon = m.icon;

            return (
              <div
                key={i}
                className="
                  group
                  bg-white
                  border border-slate-200
                  rounded-2xl
                  p-7
                  shadow-sm
                  hover:shadow-xl
                  hover:-translate-y-1
                  transition
                  relative
                  overflow-hidden
                "
              >
                {/* Hover gradient */}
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

                {/* Icon */}
                <div
                  className="
                    w-14 h-14
                    rounded-xl
                    bg-gradient-to-br
                    from-blue-500
                    to-indigo-600
                    flex items-center justify-center
                    shadow-lg
                    group-hover:scale-110
                    transition
                    relative
                  "
                >
                  <Icon className="w-7 h-7 text-white" />
                </div>

                {/* Title */}
                <h3 className="
                  mt-5
                  font-extrabold
                  text-[#0B1E4F]
                  group-hover:text-blue-700
                  transition
                ">
                  {m.title}
                </h3>

                {/* Desc */}
                <p className="text-sm text-slate-500 mt-2 leading-relaxed">
                  {m.desc}
                </p>
              </div>
            );
          })}
        </div>

        {/* Ready Box */}
        <div className="
          mt-16
          bg-gradient-to-r
          from-blue-50
          to-indigo-50
          border border-blue-200
          rounded-3xl
          p-8 md:p-10
        ">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">

            {/* Left */}
            <div>
              <h3 className="text-2xl font-extrabold text-[#0B1E4F]">
                Ready to Order?
              </h3>

              <p className="text-slate-600 mt-3">
                Start your first purchase today and enjoy instant delivery of
                your gaming credits.
              </p>

              {/* Points */}
              <div className="mt-6 space-y-3">

                <Point text="No hidden fees or charges" />
                <Point text="100% refund guarantee" />
                <Point text="Fastest delivery in the market" />

              </div>

              {/* Button */}
              <button
                className="
                  mt-7
                  bg-gradient-to-r
                  from-blue-600
                  to-indigo-600
                  hover:from-blue-700
                  hover:to-indigo-700
                  text-white
                  font-bold
                  px-6 py-3
                  rounded-xl
                  shadow-lg
                  transition
                "
              >
                Place Your Order
              </button>
            </div>

            {/* Right Image */}
            <div className="flex justify-center md:justify-end">
              <div className="
                w-full max-w-md
                rounded-2xl
                overflow-hidden
                border border-blue-200
                bg-white
                shadow-lg
              ">
                <img
                  src="/payments/checkout.png"
                  alt="Checkout preview"
                  className="w-full h-auto object-cover"
                />
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}

/* Small component for bullet points */
function Point({ text }) {
  return (
    <div className="flex items-start gap-3 text-sm text-slate-700">
      <CheckCircle2 className="w-5 h-5 text-blue-600 mt-[2px]" />
      <span className="font-semibold text-[#0B1E4F]">
        {text}
      </span>
    </div>
  );
}
