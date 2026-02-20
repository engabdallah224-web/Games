import { useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, MessageCircle, Phone, Check } from "lucide-react";

import PhoneInput from "react-phone-number-input";
import "react-phone-number-input/style.css";

import { supabase } from "../lib/supabaseClient";

const OTP_LEN = 6;

export default function Login() {
  const navigate = useNavigate();

  const [phone, setPhone] = useState("");
  const [otpSent, setOtpSent] = useState(false);
  const [otpDigits, setOtpDigits] = useState(Array(OTP_LEN).fill(""));

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const otpRefs = useRef([]);
  const otpValue = otpDigits.join("");

  const resetAllErrors = () => setError("");

  // ✅ Admin link kaliya browser-ka admin-ka ha arko
  const showAdminLink = localStorage.getItem("biriq_show_admin") === "1";

  // OTP boxes
  const setDigit = (idx, val) => {
    const next = [...otpDigits];
    next[idx] = val;
    setOtpDigits(next);
  };

  const onOtpChange = (idx, e) => {
    resetAllErrors();
    const digit = (e.target.value || "").replace(/\D/g, "").slice(-1);
    setDigit(idx, digit);
    if (digit && idx < OTP_LEN - 1) otpRefs.current?.[idx + 1]?.focus();
  };

  const onOtpKeyDown = (idx, e) => {
    if (e.key === "Backspace") {
      if (otpDigits[idx]) setDigit(idx, "");
      else if (idx > 0) {
        otpRefs.current?.[idx - 1]?.focus();
        setDigit(idx - 1, "");
      }
    }
    if (e.key === "ArrowLeft" && idx > 0) otpRefs.current?.[idx - 1]?.focus();
    if (e.key === "ArrowRight" && idx < OTP_LEN - 1)
      otpRefs.current?.[idx + 1]?.focus();
  };

  const onOtpPaste = (e) => {
    e.preventDefault();
    resetAllErrors();
    const pasted = (e.clipboardData.getData("text") || "")
      .replace(/\D/g, "")
      .slice(0, OTP_LEN);
    if (!pasted) return;

    const next = Array(OTP_LEN).fill("");
    for (let i = 0; i < pasted.length; i++) next[i] = pasted[i];
    setOtpDigits(next);

    const focusIndex = Math.min(pasted.length, OTP_LEN - 1);
    setTimeout(() => otpRefs.current?.[focusIndex]?.focus(), 0);
  };

  const handleChangePhone = () => {
    setError("");
    setOtpSent(false);
    setOtpDigits(Array(OTP_LEN).fill(""));
  };

  // Redirect by role
  const redirectByRole = async (userId) => {
    const { data: profile, error: pErr } = await supabase
      .from("profiles")
      .select("role")
      .eq("id", userId)
      .single();

    if (pErr) return navigate("/dashboard");

    if (profile?.role === "admin") {
      localStorage.setItem("biriq_role", "admin");
      return navigate("/admin");
    }

    localStorage.setItem("biriq_role", "user");
    return navigate("/dashboard");
  };

  // Send OTP
  const handleSendOtp = async () => {
    resetAllErrors();

    if (!phone || phone.length < 8) {
      setError("Please select country and enter a valid phone number");
      setOtpSent(false);
      return;
    }

    try {
      setLoading(true);

      const { error: otpErr } = await supabase.auth.signInWithOtp({
        phone,
        options: { channel: "sms" },
      });

      if (otpErr) {
        setError(otpErr.message);
        setOtpSent(false);
        return;
      }

      setOtpSent(true);
      setOtpDigits(Array(OTP_LEN).fill(""));
      setTimeout(() => otpRefs.current?.[0]?.focus(), 0);
    } finally {
      setLoading(false);
    }
  };

  const handleResendOtp = async () => {
    if (!phone) return;
    setError("");

    try {
      setLoading(true);
      const { error: otpErr } = await supabase.auth.signInWithOtp({
        phone,
        options: { channel: "sms" },
      });
      if (otpErr) return setError(otpErr.message);

      setOtpSent(true);
      setOtpDigits(Array(OTP_LEN).fill(""));
      setTimeout(() => otpRefs.current?.[0]?.focus(), 0);
    } finally {
      setLoading(false);
    }
  };

  // Verify OTP
  const handleOtpLogin = async (e) => {
    e.preventDefault();
    resetAllErrors();

    if (!phone || phone.length < 8) return setError("Please enter a valid phone number");
    if (!otpSent) return setError("Please send OTP first");
    if (otpValue.length !== OTP_LEN) return setError("Please enter full OTP code");

    try {
      setLoading(true);

      const { data, error: vErr } = await supabase.auth.verifyOtp({
        phone,
        token: otpValue,
        type: "sms",
      });

      if (vErr) return setError(vErr.message);

      localStorage.setItem("biriq_auth", "1");
      localStorage.setItem("biriq_phone", phone);

      const userId = data?.user?.id;
      if (userId) await redirectByRole(userId);
      else navigate("/dashboard");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-5xl mx-auto px-6 pt-6 flex items-center justify-between">
        <button
          onClick={() => navigate("/")}
          className="inline-flex items-center gap-2 text-sm text-slate-600 hover:text-slate-900"
        >
          <ArrowLeft size={18} />
          Back to Home
        </button>

        {/* ✅ kaliya admin browser-ka ha arko */}
        {showAdminLink && (
          <button
            onClick={() => navigate("/admin-login")}
            className="text-sm font-extrabold text-indigo-700 hover:underline"
          >
            Admin Login
          </button>
        )}
      </div>

      <div className="flex items-center justify-center px-6 pb-12 pt-6">
        <div className="w-full max-w-md bg-white border border-slate-100 rounded-2xl shadow-xl px-8 py-10">
          <div className="text-center">
            <div className="w-16 h-16 mx-auto rounded-2xl bg-gradient-to-br from-indigo-600 to-orange-400 flex items-center justify-center shadow-md">
              <MessageCircle className="text-white" size={28} />
            </div>

            <h1 className="mt-5 text-3xl font-extrabold tracking-tight text-slate-900">
              Welcome to Biriq Store
            </h1>
            <p className="mt-2 text-sm text-slate-500">Login with OTP (SMS)</p>
          </div>

          <div className="mt-8">
            <form onSubmit={handleOtpLogin}>
              {!otpSent && (
                <>
                  <label className="block text-sm font-bold text-slate-800">
                    Phone Number
                  </label>

                  <div className="mt-3 rounded-xl border border-slate-200 bg-white px-3 py-2 focus-within:ring-2 focus-within:ring-indigo-500">
                    <div className="flex items-center gap-2">
                      <Phone size={18} className="text-slate-400" />
                      <PhoneInput
                        international
                        defaultCountry="SO"
                        value={phone}
                        onChange={(v) => {
                          setPhone(v || "");
                          setError("");
                        }}
                        className="w-full"
                        numberInputProps={{
                          className:
                            "w-full bg-transparent outline-none text-sm text-slate-800 placeholder:text-slate-400",
                          placeholder: "Enter your phone number",
                        }}
                      />
                    </div>
                  </div>

                  <p className="mt-2 text-xs text-slate-500">Select country + number</p>

                  {error && (
                    <div className="mt-3 text-sm font-semibold text-red-600">
                      {error}
                    </div>
                  )}

                  <button
                    type="button"
                    onClick={handleSendOtp}
                    disabled={loading}
                    className="mt-6 w-full h-11 rounded-xl bg-indigo-500 hover:bg-indigo-600 disabled:opacity-60 transition text-white font-extrabold inline-flex items-center justify-center gap-2"
                  >
                    <MessageCircle size={18} />
                    {loading ? "Sending..." : "Send OTP (SMS)"}
                  </button>
                </>
              )}

              {otpSent && (
                <>
                  <div className="rounded-xl border bg-orange-50/50 border-orange-200 px-4 py-3 flex items-center gap-2">
                    <Phone size={18} className="text-indigo-600" />
                    <div className="text-sm text-slate-700">
                      <span className="font-bold">Phone:</span>{" "}
                      <span className="font-semibold">{phone}</span>
                    </div>
                  </div>

                  <div className="mt-6 text-sm font-extrabold text-slate-800">
                    Enter OTP Code
                  </div>

                  <div className="mt-3 flex items-center justify-between gap-2">
                    {otpDigits.map((d, idx) => (
                      <input
                        key={idx}
                        ref={(el) => (otpRefs.current[idx] = el)}
                        inputMode="numeric"
                        autoComplete="one-time-code"
                        maxLength={1}
                        value={d}
                        onChange={(e) => onOtpChange(idx, e)}
                        onKeyDown={(e) => onOtpKeyDown(idx, e)}
                        onPaste={onOtpPaste}
                        className="w-12 h-12 text-center text-lg font-extrabold rounded-xl border border-slate-200 bg-white outline-none focus:ring-2 focus:ring-indigo-500"
                      />
                    ))}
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
                    {loading ? "Verifying..." : "Verify & Login"}
                  </button>

                  <button
                    type="button"
                    onClick={handleChangePhone}
                    className="mt-4 w-full text-sm font-extrabold text-indigo-700 hover:underline"
                  >
                    Change Phone Number
                  </button>

                  <div className="mt-4 text-center text-xs text-slate-500">
                    Didn’t receive code?{" "}
                    <button
                      type="button"
                      onClick={handleResendOtp}
                      disabled={loading}
                      className="text-orange-600 font-extrabold hover:underline disabled:opacity-60"
                    >
                      Resend OTP
                    </button>
                  </div>
                </>
              )}
            </form>

            <div className="my-7 border-t border-slate-200" />
            <p className="text-xs text-center text-slate-500">
              By logging in, you agree to our{" "}
              <span className="text-indigo-600 font-semibold">
                Terms &amp; Conditions
              </span>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}