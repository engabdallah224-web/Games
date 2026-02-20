import { Link } from "react-router-dom";

export default function Failed() {
  return (
    <div className="min-h-screen bg-white flex items-center justify-center p-6">
      <div className="max-w-md w-full rounded-2xl border border-red-200 bg-red-50 p-6">
        <div className="text-2xl font-extrabold text-red-800">❌ Payment Failed</div>
        <div className="mt-2 text-sm text-slate-700">
          Payment-ka wuu fashilmay ama waa la cancel gareeyay.
        </div>
        <Link to="/payments" className="mt-4 inline-block px-5 py-2 rounded-xl bg-red-600 text-white font-bold">
          Try Again
        </Link>
      </div>
    </div>
  );
}