import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import Home from "./pages/Home";
import Shuruudaha from "./pages/Shuruudaha";
import LacagCelinta from "./pages/LacagCelinta";
import FAQ from "./pages/FAQ";
import Login from "./pages/Login";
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

// ✅ ADMIN PAGES
import AdminLayout from "./pages/admin/AdminLayout";
import AdminDashboard from "./pages/admin/AdminDashboard";
import AdminCustomers from "./pages/admin/AdminCustomers";
import AdminOrders from "./pages/admin/AdminOrders";
import AdminPayments from "./pages/admin/AdminPayments";
import AdminReports from "./pages/admin/AdminReports";
import AdminContentManager from "./pages/admin/AdminContentManager";

// ✅ NEW: Mobile bottom menu (shows only on mobile/tablet, stays on every page)
import MobileBottomNav from "./components/MobileBottomNav";

function RequireAdmin({ children }) {
  const authed = localStorage.getItem("biriq_auth") === "1";
  const role = localStorage.getItem("biriq_role");
  if (!authed || role !== "admin") return <Navigate to="/login" replace />;
  return children;
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* ✅ PUBLIC */}
        <Route path="/" element={<Home />} />
        <Route path="/category/:id" element={<CategoryPage />} />
        <Route path="/shuruudaha" element={<Shuruudaha />} />
        <Route path="/lacag-celinta" element={<LacagCelinta />} />
        <Route path="/faq" element={<FAQ />} />

        {/* ✅ Contact page (still exists if you want) */}
        <Route path="/contact" element={<Contact />} />

        <Route path="/login" element={<Login />} />

        {/* ✅ Account + Checkout */}
        <Route path="/account/:id" element={<AccountPage />} />
        <Route path="/checkout/:id" element={<CheckoutPage />} />

        {/* ✅ USER (Protected) */}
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

        {/* ✅ OPTIONAL (Protected) */}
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

        {/* ✅ ADMIN PANEL */}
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

        {/* ✅ FALLBACK */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>

      {/* ✅ IMPORTANT: This stays OUTSIDE Routes so it shows on EVERY page (mobile/tablet only) */}
      <MobileBottomNav />
    </BrowserRouter>
  );
}