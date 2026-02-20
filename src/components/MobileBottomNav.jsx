import { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { Home, MessageCircle, ShoppingBag, User, LogIn, X, PhoneCall } from "lucide-react";

export default function MobileBottomNav() {
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();

  const authed = localStorage.getItem("biriq_auth") === "1";
  const loginOrProfileTo = authed ? "/profile" : "/login";
  const loginOrProfileLabel = authed ? "Profile" : "Login";
  const loginOrProfileIcon = authed ? <User size={20} /> : <LogIn size={20} />;

  return (
    <>
      {/* ✅ ONLY MOBILE/TABLET: always visible on every page */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 z-[999]">
        <div className="mx-3 mb-3 rounded-3xl bg-white shadow-[0_18px_60px_rgba(0,0,0,0.12)] p-2">
          <div className="grid grid-cols-4 gap-2">
            <NavIcon to="/" icon={<Home size={20} />} label="Home" />

            {/* Contact opens popup */}
            <button
              onClick={() => setOpen(true)}
              className="flex flex-col items-center justify-center py-2.5 rounded-2xl hover:bg-slate-50 transition"
            >
              <div className="text-[#0B1B3A]">
                <MessageCircle size={20} />
              </div>
              <div className="text-[11px] font-black text-slate-700">Contact</div>
            </button>

            <NavIcon to="/orders" icon={<ShoppingBag size={20} />} label="Orders" />

            <NavIcon to={loginOrProfileTo} icon={loginOrProfileIcon} label={loginOrProfileLabel} />
          </div>
        </div>
      </div>

      {/* Contact Modal */}
      {open && (
        <div className="fixed inset-0 z-[1000] flex items-end sm:items-center justify-center">
          <button className="absolute inset-0 bg-black/40" onClick={() => setOpen(false)} />

          <div className="relative w-full sm:max-w-lg bg-white rounded-t-3xl sm:rounded-3xl shadow-xl p-5 m-0 sm:m-4">
            <div className="flex items-start justify-between gap-3">
              <div>
                <div className="text-lg font-black text-slate-900">Contact / Support</div>
                <div className="text-sm text-slate-600 mt-1">
                  Haddii aad u baahan tahay caawimaad, nagala soo xiriir:
                </div>
              </div>
              <button
                onClick={() => setOpen(false)}
                className="w-10 h-10 rounded-2xl bg-slate-100 hover:bg-slate-200 flex items-center justify-center"
              >
                <X size={18} />
              </button>
            </div>

            <div className="mt-4 space-y-3">
              <a
                className="flex items-center justify-between gap-3 p-4 rounded-3xl bg-slate-50 hover:bg-slate-100 transition"
                href="https://wa.me/252616010749"
                target="_blank"
                rel="noreferrer"
              >
                <div className="flex items-center gap-3">
                  <div className="w-11 h-11 rounded-2xl bg-[#0B1B3A] flex items-center justify-center text-white">
                    <MessageCircle size={18} />
                  </div>
                  <div>
                    <div className="font-extrabold text-slate-900">WhatsApp</div>
                    <div className="text-sm text-slate-600">+252 616 010 749</div>
                  </div>
                </div>
                <span className="text-slate-400">↗</span>
              </a>

              <a
                className="flex items-center justify-between gap-3 p-4 rounded-3xl bg-slate-50 hover:bg-slate-100 transition"
                href="tel:+252616010749"
              >
                <div className="flex items-center gap-3">
                  <div className="w-11 h-11 rounded-2xl bg-[#0B1B3A] flex items-center justify-center text-white">
                    <PhoneCall size={18} />
                  </div>
                  <div>
                    <div className="font-extrabold text-slate-900">Call</div>
                    <div className="text-sm text-slate-600">+252 616 010 749</div>
                  </div>
                </div>
                <span className="text-slate-400">↗</span>
              </a>
            </div>

            <button
              onClick={() => {
                setOpen(false);
                // optional: haddii aad rabto inuu ku geeyo contact page
                // navigate("/contact");
              }}
              className="mt-4 w-full px-4 py-3 rounded-2xl bg-[#0B1B3A] text-white font-black hover:opacity-95"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </>
  );
}

function NavIcon({ to, icon, label }) {
  return (
    <NavLink
      to={to}
      className={({ isActive }) =>
        [
          "flex flex-col items-center justify-center py-2.5 rounded-2xl transition",
          isActive ? "bg-[#0B1B3A] text-white" : "hover:bg-slate-50 text-slate-700",
        ].join(" ")
      }
      title={label}
    >
      <div className="text-[#0B1B3A]">{icon}</div>
      <div className="text-[11px] font-black">{label}</div>
    </NavLink>
  );
}