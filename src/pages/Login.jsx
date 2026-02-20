import { useMemo, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, MessageCircle, Mail, Phone, Lock, Check } from "lucide-react";

import PhoneInput from "react-phone-number-input";
import "react-phone-number-input/style.css";

const DEMO_OTP = "1234";
const DEMO_ADMIN_EMAIL = "admin@gmail.com";
const DEMO_ADMIN_PASS = "admin123";

const OTP_LEN = 4;

export default function Login() {
  const navigate = useNavigate();

  const [tab, setTab] = useState("otp"); // "otp" | "email"

  // OTP
  const [phone, setPhone] = useState(""); // E.164 like +252...
  const [otpSent, setOtpSent] = useState(false);
  const [otpDigits, setOtpDigits] = useState(Array(OTP_LEN).fill(""));

  // EMAIL
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [error, setError] = useState("");

  const otpRefs = useRef([]);

  const title = "Welcome to Biriq Store";
  const subtitle = useMemo(() => {
    return tab === "otp"
      ? "Login with OTP via WhatsApp"
      : "Login with Email & Password";
  }, [tab]);

  const resetAllErrors = () => setError("");

  const handleSwitchTab = (nextTab) => {
    setTab(nextTab);
    setError("");
    // reset OTP flow when switching
    setOtpSent(false);
    setOtpDigits(Array(OTP_LEN).fill(""));
  };

  const otpValue = otpDigits.join("");

  const handleSendOtp = () => {
    resetAllErrors();

    if (!phone || phone.length < 8) {
      setError("Please select country and enter a valid phone number");
      setOtpSent(false);
      return;
    }

    setOtpSent(true);
    setOtpDigits(Array(OTP_LEN).fill(""));

    // focus first box
    setTimeout(() => otpRefs.current?.[0]?.focus(), 0);

    alert(`OTP sent to ${phone}: ${DEMO_OTP}`);
  };

  const handleResendOtp = () => {
    if (!phone) return;
    setError("");
    setOtpSent(true);
    setOtpDigits(Array(OTP_LEN).fill(""));
    setTimeout(() => otpRefs.current?.[0]?.focus(), 0);
    alert(`OTP resent to ${phone}: ${DEMO_OTP}`);
  };

  const handleChangePhone = () => {
    setError("");
    setOtpSent(false);
    setOtpDigits(Array(OTP_LEN).fill(""));
    // optional: focus phone input is handled by browser
  };

  // ✅ OTP BOX HANDLERS
  const setDigit = (idx, val) => {
    const next = [...otpDigits];
    next[idx] = val;
    setOtpDigits(next);
  };

  const onOtpChange = (idx, e) => {
    resetAllErrors();
    const raw = e.target.value;

    // allow only 0-9
    const digit = raw.replace(/\D/g, "").slice(-1); // last digit only
    setDigit(idx, digit);

    if (digit && idx < OTP_LEN - 1) {
      otpRefs.current?.[idx + 1]?.focus();
    }
  };

  const onOtpKeyDown = (idx, e) => {
    if (e.key === "Backspace") {
      if (otpDigits[idx]) {
        // clear current
        setDigit(idx, "");
      } else if (idx > 0) {
        // move back
        otpRefs.current?.[idx - 1]?.focus();
        setDigit(idx - 1, "");
      }
    }

    if (e.key === "ArrowLeft" && idx > 0) {
      otpRefs.current?.[idx - 1]?.focus();
    }
    if (e.key === "ArrowRight" && idx < OTP_LEN - 1) {
      otpRefs.current?.[idx + 1]?.focus();
    }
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

  const handleOtpLogin = (e) => {
    e.preventDefault();
    resetAllErrors();

    if (!phone || phone.length < 8) {
      setError("Please enter a valid phone number");
      return;
    }
    if (!otpSent) {
      setError("Please send OTP first");
      return;
    }
    if (otpValue.length !== OTP_LEN) {
      setError("Please enter full OTP code");
      return;
    }

    if (otpValue === DEMO_OTP) {
      localStorage.setItem("biriq_auth", "1");
      localStorage.setItem("biriq_role", "user");
      localStorage.setItem("biriq_phone", phone);
      navigate("/dashboard");
    } else {
      setError("Invalid OTP. Please try again.");
    }
  };

  const handleEmailLogin = (e) => {
    e.preventDefault();
    resetAllErrors();

    if (!email || !password) {
      setError("Please enter email & password");
      return;
    }

    // ✅ DEMO ADMIN LOGIN
    if (email === DEMO_ADMIN_EMAIL && password === DEMO_ADMIN_PASS) {
      localStorage.setItem("biriq_auth", "1");
      localStorage.setItem("biriq_role", "admin");
      localStorage.setItem("biriq_email", email);
      navigate("/admin");
      return;
    }

    setError("Invalid email or password");
  };

  const GradientIcon = tab === "otp" ? MessageCircle : Mail;

  return (
    <div className="min-h-screen bg-white">
      {/* Top left back */}
      <div className="max-w-5xl mx-auto px-6 pt-6">
        <button
          onClick={() => navigate("/")}
          className="inline-flex items-center gap-2 text-sm text-slate-600 hover:text-slate-900"
        >
          <ArrowLeft size={18} />
          Back to Home
        </button>
      </div>

      {/* Center card */}
      <div className="flex items-center justify-center px-6 pb-12 pt-6">
        <div className="w-full max-w-md bg-white border border-slate-100 rounded-2xl shadow-xl px-8 py-10">
          {/* Header */}
          <div className="text-center">
            <div className="w-16 h-16 mx-auto rounded-2xl bg-gradient-to-br from-indigo-600 to-orange-400 flex items-center justify-center shadow-md">
              <GradientIcon className="text-white" size={28} />
            </div>

            <h1 className="mt-5 text-3xl font-extrabold tracking-tight text-slate-900">
              {title}
            </h1>
            <p className="mt-2 text-sm text-slate-500">{subtitle}</p>
          </div>

          {/* Tabs */}
          <div className="mt-7 bg-slate-100 rounded-xl p-1 flex gap-1">
            <button
              type="button"
              onClick={() => handleSwitchTab("otp")}
              className={`flex-1 h-10 rounded-lg font-bold text-sm inline-flex items-center justify-center gap-2 transition
                ${
                  tab === "otp"
                    ? "bg-white shadow text-indigo-700"
                    : "text-slate-500 hover:text-slate-700"
                }
              `}
            >
              <MessageCircle size={16} />
              OTP
            </button>

            <button
              type="button"
              onClick={() => handleSwitchTab("email")}
              className={`flex-1 h-10 rounded-lg font-bold text-sm inline-flex items-center justify-center gap-2 transition
                ${
                  tab === "email"
                    ? "bg-white shadow text-indigo-700"
                    : "text-slate-500 hover:text-slate-700"
                }
              `}
            >
              <Mail size={16} />
              Email
            </button>
          </div>

          {/* Body */}
          <div className="mt-8">
            {/* OTP TAB */}
            {tab === "otp" && (
              <form onSubmit={handleOtpLogin}>
                {/* PHONE INPUT visible only BEFORE otpSent */}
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

                    <p className="mt-2 text-xs text-slate-500">
                      Select country + number (all countries supported)
                    </p>

                    {error && (
                      <div className="mt-3 text-sm font-semibold text-red-600">
                        {error}
                      </div>
                    )}

                    <button
                      type="button"
                      onClick={handleSendOtp}
                      className="mt-6 w-full h-11 rounded-xl bg-indigo-300/70 hover:bg-indigo-300 transition text-white font-extrabold inline-flex items-center justify-center gap-2"
                    >
                      <MessageCircle size={18} />
                      Send OTP via WhatsApp
                    </button>
                  </>
                )}

                {/* OTP SCREEN (like screenshot) */}
                {otpSent && (
                  <>
                    {/* phone summary box */}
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

                    {/* OTP boxes */}
                    <div className="mt-3 flex items-center justify-between gap-3">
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

                    <p className="mt-2 text-xs text-slate-500">
                      Demo OTP: <span className="font-semibold">{DEMO_OTP}</span>
                    </p>

                    {error && (
                      <div className="mt-3 text-sm font-semibold text-red-600">
                        {error}
                      </div>
                    )}

                    <button
                      type="submit"
                      className="mt-6 w-full h-11 rounded-xl bg-orange-300 hover:bg-orange-400 transition text-white font-extrabold inline-flex items-center justify-center gap-2"
                    >
                      <Check size={18} />
                      Verify & Login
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
                        className="text-orange-600 font-extrabold hover:underline"
                      >
                        Resend OTP
                      </button>
                    </div>
                  </>
                )}

                <div className="my-7 border-t border-slate-200" />

                <p className="text-xs text-center text-slate-500">
                  By logging in, you agree to our{" "}
                  <span className="text-indigo-600 font-semibold">
                    Terms &amp; Conditions
                  </span>
                </p>
              </form>
            )}

            {/* EMAIL TAB */}
            {tab === "email" && (
              <form onSubmit={handleEmailLogin}>
                <label className="block text-sm font-bold text-slate-800">
                  Email Address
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
                    placeholder="Enter your email"
                    className="w-full bg-transparent outline-none text-sm text-slate-800 placeholder:text-slate-400"
                  />
                </div>

                <p className="mt-2 text-xs text-slate-500">
                  Admin:{" "}
                  <span className="font-semibold">{DEMO_ADMIN_EMAIL}</span>
                </p>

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
                    placeholder="Enter your password"
                    className="w-full bg-transparent outline-none text-sm text-slate-800 placeholder:text-slate-400"
                  />
                </div>

                <p className="mt-2 text-xs text-slate-500">
                  Admin:{" "}
                  <span className="font-semibold">{DEMO_ADMIN_PASS}</span>
                </p>

                {error && (
                  <div className="mt-3 text-sm font-semibold text-red-600">
                    {error}
                  </div>
                )}

                <button
                  type="submit"
                  className="mt-6 w-full h-11 rounded-xl bg-orange-300 hover:bg-orange-400 transition text-white font-extrabold inline-flex items-center justify-center gap-2"
                >
                  <Check size={18} />
                  Login
                </button>

                <div className="my-7 border-t border-slate-200" />

                <p className="text-xs text-center text-slate-500">
                  By logging in, you agree to our{" "}
                  <span className="text-indigo-600 font-semibold">
                    Terms &amp; Conditions
                  </span>
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}