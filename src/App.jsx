import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import Home from "./pages/Home";
import Shuruudaha from "./pages/Shuruudaha";
import LacagCelinta from "./pages/LacagCelinta";
import FAQ from "./pages/FAQ";
import Login from "./pages/Login";
import AdminLogin from "./pages/AdminLogin";
import Dashboard from "./pages/Dashboard";
import ProtectedRoute from "./components/ProtectedRoute";

import CategoryPage from "./pages/CategoryPage";

// ✅ Account + Checkout
import AccountPage from "./pages/AccountPage";
import CheckoutPage from "./pages/CheckoutPage";

// ✅ Menu pages
import Contact from "./pages/Contact";
import Orders from "./pages/Orders";
import Profile from "./pages/Profile";

// ✅ OPTIONAL pages
import Analytics from "./pages/Analytics";
import Payments from "./pages/Payments";
import Setting from "./pages/Setting";

// ✅ Payment result pages
import Success from "./pages/Success";
import Failed from "./pages/Failed";

// ✅ ADMIN PAGES
import AdminLayout from "./pages/admin/AdminLayout";
import AdminDashboard from "./pages/admin/AdminDashboard";
import AdminCustomers from "./pages/admin/AdminCustomers";
import AdminOrders from "./pages/admin/AdminOrders";
import AdminPayments from "./pages/admin/AdminPayments";
import AdminReports from "./pages/admin/AdminReports";
import AdminContentManager from "./pages/admin/AdminContentManager";

// ✅ Mobile bottom menu
import MobileBottomNav from "./components/MobileBottomNav";

/**
 * ✅ Admin Guard (route protection)
 * - haddii uusan login ahayn ama role != admin => u dir /admin-login
 */
function RequireAdmin({ children }) {
  const authed = localStorage.getItem("biriq_auth") === "1";
  const role = localStorage.getItem("biriq_role");

  if (!authed || role !== "admin") {
    return <Navigate to="/admin-login" replace />;
  }

  return children;
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* ================= PUBLIC ================= */}
        <Route path="/" element={<Home />} />
        <Route path="/category/:id" element={<CategoryPage />} />
        <Route path="/shuruudaha" element={<Shuruudaha />} />
        <Route path="/lacag-celinta" element={<LacagCelinta />} />
        <Route path="/faq" element={<FAQ />} />
        <Route path="/contact" element={<Contact />} />

        {/* ✅ USER LOGIN (SMS OTP) */}
        <Route path="/login" element={<Login />} />

        {/* ✅ ADMIN LOGIN (EMAIL/PASSWORD) */}
        <Route path="/admin-login" element={<AdminLogin />} />

        {/* ✅ Payment result pages (PUBLIC) */}
        <Route path="/success" element={<Success />} />
        <Route path="/failed" element={<Failed />} />

        {/* ================= ACCOUNT + CHECKOUT ================= */}
        <Route path="/account/:id" element={<AccountPage />} />
        <Route path="/checkout/:id" element={<CheckoutPage />} />

        {/* ================= USER (Protected) ================= */}
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        />

        <Route
          path="/orders"
          element={
            <ProtectedRoute>
              <Orders />
            </ProtectedRoute>
          }
        />

        <Route
          path="/profile"
          element={
            <ProtectedRoute>
              <Profile />
            </ProtectedRoute>
          }
        />

        {/* ================= OPTIONAL (Protected) ================= */}
        <Route
          path="/analytics"
          element={
            <ProtectedRoute>
              <Analytics />
            </ProtectedRoute>
          }
        />

        <Route
          path="/payments"
          element={
            <ProtectedRoute>
              <Payments />
            </ProtectedRoute>
          }
        />

        <Route
          path="/setting"
          element={
            <ProtectedRoute>
              <Setting />
            </ProtectedRoute>
          }
        />

        {/* ================= ADMIN (Protected) ================= */}
        <Route
          path="/admin"
          element={
            <RequireAdmin>
              <AdminLayout />
            </RequireAdmin>
          }
        >
          <Route index element={<AdminDashboard />} />
          <Route path="customers" element={<AdminCustomers />} />
          <Route path="orders" element={<AdminOrders />} />
          <Route path="payments" element={<AdminPayments />} />
          <Route path="reports" element={<AdminReports />} />
          <Route path="content" element={<AdminContentManager />} />
        </Route>

        {/* ================= FALLBACK ================= */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>

      {/* Mobile bottom nav (all pages) */}
      <MobileBottomNav />
    </BrowserRouter>
  );
}