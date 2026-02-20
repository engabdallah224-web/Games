import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, Mail, Lock, Check } from "lucide-react";
import { supabase } from "../lib/supabaseClient";

export default function AdminLogin() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleAdminLogin = async (e) => {
    e.preventDefault();
    setError("");

    if (!email || !password) return setError("Enter admin email & password");

    try {
      setLoading(true);

      const { data, error: sErr } = await supabase.auth.signInWithPassword({
        email,
        password,
      });

      if (sErr) return setError(sErr.message);

      const userId = data?.user?.id;
      if (!userId) return setError("Login failed. Try again.");

      // check role
      const { data: profile, error: pErr } = await supabase
        .from("profiles")
        .select("role")
        .eq("id", userId)
        .single();

      if (pErr) {
        await supabase.auth.signOut();
        return setError("Profile/role not found. Create profiles table + role.");
      }

      if (profile?.role !== "admin") {
        await supabase.auth.signOut();
        return setError("You are not admin.");
      }

      // ✅ clear user flags (optional but clean)
      localStorage.removeItem("biriq_phone");
      localStorage.setItem("biriq_auth", "1");
      localStorage.setItem("biriq_role", "admin");
      localStorage.setItem("biriq_email", email);

      navigate("/admin");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-5xl mx-auto px-6 pt-6">
        <button
          onClick={() => navigate("/")}
          className="inline-flex items-center gap-2 text-sm text-slate-600 hover:text-slate-900"
        >
          <ArrowLeft size={18} />
          Back to Home
        </button>
      </div>

      <div className="flex items-center justify-center px-6 pb-12 pt-6">
        <div className="w-full max-w-md bg-white border border-slate-100 rounded-2xl shadow-xl px-8 py-10">
          <div className="text-center">
            <div className="w-16 h-16 mx-auto rounded-2xl bg-gradient-to-br from-indigo-600 to-orange-400 flex items-center justify-center shadow-md">
              <Mail className="text-white" size={28} />
            </div>

            <h1 className="mt-5 text-3xl font-extrabold tracking-tight text-slate-900">
              Admin Login
            </h1>
            <p className="mt-2 text-sm text-slate-500">
              Only admins can access admin dashboard
            </p>
          </div>

          <form onSubmit={handleAdminLogin} className="mt-8">
            <label className="block text-sm font-bold text-slate-800">
              Admin Email
            </label>

            <div className="mt-3 flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 h-11 focus-within:ring-2 focus-within:ring-indigo-500">
              <Mail size={18} className="text-slate-400" />
              <input
                type="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  setError("");
                }}
                placeholder="admin@email.com"
                className="w-full bg-transparent outline-none text-sm text-slate-800 placeholder:text-slate-400"
              />
            </div>

            <label className="block mt-5 text-sm font-bold text-slate-800">
              Password
            </label>

            <div className="mt-3 flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 h-11 focus-within:ring-2 focus-within:ring-indigo-500">
              <Lock size={18} className="text-slate-400" />
              <input
                type="password"
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  setError("");
                }}
                placeholder="Enter password"
                className="w-full bg-transparent outline-none text-sm text-slate-800 placeholder:text-slate-400"
              />
            </div>

            {error && (
              <div className="mt-3 text-sm font-semibold text-red-600">
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="mt-6 w-full h-11 rounded-xl bg-orange-500 hover:bg-orange-600 disabled:opacity-60 transition text-white font-extrabold inline-flex items-center justify-center gap-2"
            >
              <Check size={18} />
              {loading ? "Logging in..." : "Login as Admin"}
            </button>

            <div className="mt-5 text-center">
              <button
                type="button"
                onClick={() => navigate("/login")}
                className="text-sm font-extrabold text-indigo-700 hover:underline"
              >
                Back to User Login
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}