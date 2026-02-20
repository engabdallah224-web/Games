import { Link } from "react-router-dom";

export default function Success() {
  return (
    <div className="min-h-screen bg-white flex items-center justify-center p-6">
      <div className="max-w-md w-full rounded-2xl border border-green-200 bg-green-50 p-6">
        <div className="text-2xl font-extrabold text-green-800">✅ Payment Success</div>
        <div className="mt-2 text-sm text-slate-700">
          WaafiPay payment-ka waa guuleystay.
        </div>
        <Link to="/" className="mt-4 inline-block px-5 py-2 rounded-xl bg-green-600 text-white font-bold">
          Go Home
        </Link>
      </div>
    </div>
  );
}