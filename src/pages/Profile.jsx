import { useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { User, Shield, LogIn, LogOut, ArrowRight, PhoneCall, Mail } from "lucide-react";

export default function Profile() {
  const navigate = useNavigate();

  const auth = localStorage.getItem("biriq_auth") === "1";
  const role = localStorage.getItem("biriq_role") || "user";

  const phone = localStorage.getItem("biriq_phone") || "";
  const email = localStorage.getItem("biriq_email") || "";

  const customerId = localStorage.getItem("biriq_customerId") || "#7890";
  const joined = localStorage.getItem("biriq_joined") || "10/16/2025";

  const dashboardPath = useMemo(() => {
    return role === "admin" ? "/admin" : "/dashboard";
  }, [role]);

  const handleLogout = () => {
    localStorage.removeItem("biriq_auth");
    localStorage.removeItem("biriq_role");
    localStorage.removeItem("biriq_phone");
    localStorage.removeItem("biriq_email");
    // optional: clear other keys if you want
    navigate("/login");
  };

  // ✅ NOT LOGGED IN → show profile page with login button (NO MODAL)
  if (!auth) {
    return (
      <div className="min-h-screen bg-white">
        <div className="max-w-4xl mx-auto px-4 py-10">
          <div className="rounded-3xl bg-slate-50 p-6 sm:p-8">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-2xl bg-[#0B1B3A] text-white flex items-center justify-center">
                <User size={20} />
              </div>
              <div className="min-w-0">
                <div className="text-xl sm:text-2xl font-black text-slate-900">Profile</div>
                <div className="text-sm text-slate-600 mt-1">
                  Si aad u aragto xogtaada iyo orders-kaaga, fadlan samee login.
                </div>
              </div>
            </div>

            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3">
              <button
                onClick={() => navigate("/login")}
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-2xl bg-[#0B1B3A] text-white font-black hover:opacity-95"
              >
                <LogIn size={18} /> Login
              </button>

              <button
                onClick={() => navigate("/")}
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-2xl bg-white text-[#0B1B3A] font-black hover:bg-slate-100"
              >
                <ArrowRight size={18} /> Back to Home
              </button>
            </div>

            <div className="mt-5 rounded-3xl bg-white p-5">
              <div className="text-sm font-black text-slate-900">Maxaad ka helaysaa markaad login gasho?</div>
              <ul className="mt-2 text-sm text-slate-600 space-y-1 list-disc pl-5">
                <li>Dashboard & overview</li>
                <li>Recent Orders + Order Details</li>
                <li>Contact / Support</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // ✅ LOGGED IN → show real profile info
  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-5xl mx-auto px-4 py-10">
        <div className="rounded-3xl bg-slate-50 p-6 sm:p-8">
          <div className="flex items-start justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl bg-[#0B1B3A] text-white flex items-center justify-center">
                <Shield size={20} />
              </div>
              <div>
                <div className="text-xs text-slate-500">Account</div>
                <div className="text-xl sm:text-2xl font-black text-slate-900">
                  {role === "admin" ? "Admin" : "User"} Profile
                </div>
              </div>
            </div>

            <button
              onClick={handleLogout}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-white text-[#0B1B3A] font-black hover:bg-slate-100"
            >
              <LogOut size={18} /> Logout
            </button>
          </div>

          <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-3">
            <InfoCard
              icon={<User size={18} className="text-[#0B1B3A]" />}
              label="Customer ID"
              value={customerId}
            />
            <InfoCard
              icon={<PhoneCall size={18} className="text-[#0B1B3A]" />}
              label="Phone"
              value={phone || "—"}
            />
            <InfoCard
              icon={<Mail size={18} className="text-[#0B1B3A]" />}
              label="Email"
              value={email || "—"}
            />
          </div>

          <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-3">
            <InfoCard
              icon={<Shield size={18} className="text-[#0B1B3A]" />}
              label="Role"
              value={role}
            />
            <InfoCard
              icon={<Shield size={18} className="text-[#0B1B3A]" />}
              label="Joined"
              value={joined}
            />
          </div>

          <div className="mt-6">
            <button
              onClick={() => navigate(dashboardPath)}
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-2xl bg-[#0B1B3A] text-white font-black hover:opacity-95"
            >
              Go to Dashboard <ArrowRight size={18} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function InfoCard({ icon, label, value }) {
  return (
    <div className="rounded-3xl bg-white p-4">
      <div className="flex items-center gap-3">
        <div className="w-11 h-11 rounded-2xl bg-slate-100 flex items-center justify-center">
          {icon}
        </div>
        <div className="min-w-0">
          <div className="text-xs text-slate-500">{label}</div>
          <div className="font-black text-slate-900 truncate">{value}</div>
        </div>
      </div>
    </div>
  );
}