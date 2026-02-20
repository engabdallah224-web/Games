import { NavLink, Outlet, useNavigate } from "react-router-dom";
import {
  LayoutDashboard,
  Users,
  ShoppingCart,
  CreditCard,
  BarChart3,
  FileText,
  Moon,
  X,
} from "lucide-react";

function cls(isActive) {
  return (
    "flex items-center gap-3 px-4 py-3 rounded-xl transition font-semibold " +
    (isActive
      ? "bg-white/15 text-white"
      : "text-white/80 hover:text-white hover:bg-white/10")
  );
}

export default function AdminLayout() {
  const navigate = useNavigate();
  const email = localStorage.getItem("biriq_email") || "admin@gmail.com";

  const logout = () => {
    localStorage.removeItem("biriq_auth");
    localStorage.removeItem("biriq_role");
    localStorage.removeItem("biriq_email");
    navigate("/login");
  };

  return (
    <div className="min-h-screen bg-slate-50 flex">
      {/* SIDEBAR */}
      <aside className="w-[270px] bg-gradient-to-b from-[#1E3A8A] to-[#1E2E6F] text-white px-4 py-5 hidden md:block">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-orange-500 flex items-center justify-center font-extrabold">
              B
            </div>
            <div>
              <div className="text-lg font-extrabold leading-4">Biriq</div>
              <div className="text-xs text-white/70 font-semibold">Admin Panel</div>
            </div>
          </div>
          <button
            onClick={logout}
            className="p-2 rounded-lg hover:bg-white/10 text-white/90"
            title="Logout"
          >
            <X size={18} />
          </button>
        </div>

        <nav className="space-y-2">
          <NavLink to="/admin" end className={({ isActive }) => cls(isActive)}>
            <LayoutDashboard size={18} />
            Dashboard
          </NavLink>
          <NavLink to="/admin/customers" className={({ isActive }) => cls(isActive)}>
            <Users size={18} />
            Customers
          </NavLink>
          <NavLink to="/admin/orders" className={({ isActive }) => cls(isActive)}>
            <ShoppingCart size={18} />
            Orders
          </NavLink>
          <NavLink to="/admin/payments" className={({ isActive }) => cls(isActive)}>
            <CreditCard size={18} />
            Payments
          </NavLink>
          <NavLink to="/admin/reports" className={({ isActive }) => cls(isActive)}>
            <BarChart3 size={18} />
            Reports
          </NavLink>
          <NavLink to="/admin/content" className={({ isActive }) => cls(isActive)}>
            <FileText size={18} />
            Content Manager
          </NavLink>
        </nav>
      </aside>

      {/* MAIN */}
      <div className="flex-1 min-w-0">
        {/* TOPBAR */}
        <header className="h-16 bg-white border-b flex items-center justify-between px-6">
          <div />
          <div className="flex items-center gap-4">
            <button className="w-10 h-10 rounded-xl bg-slate-100 hover:bg-slate-200 flex items-center justify-center">
              <Moon size={18} />
            </button>

            <div className="text-right leading-4">
              <div className="text-sm font-semibold text-slate-700">{email}</div>
              <div className="text-xs text-slate-400">Administrator</div>
            </div>

            <div className="w-10 h-10 rounded-full bg-orange-500 text-white font-extrabold flex items-center justify-center">
              A
            </div>
          </div>
        </header>

        {/* PAGE */}
        <main className="p-6">
          <Outlet />
          <div className="mt-10 text-center text-xs text-slate-400">
            © 2025 Biriq Store. All rights reserved.
          </div>
        </main>
      </div>
    </div>
  );
}