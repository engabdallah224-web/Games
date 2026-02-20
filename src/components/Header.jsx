import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { FaUserCircle } from "react-icons/fa";
import {
  Menu,
  X,
  Bell,
  Search,
  Home,
  FileText,
  RotateCcw,
  HelpCircle,
  PhoneCall,
  Package,
  User,
  LayoutDashboard,
  LogOut,
} from "lucide-react";

export default function Header() {
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const isLoggedIn = localStorage.getItem("biriq_auth") === "1";
  const phone = localStorage.getItem("biriq_phone");
  const email = localStorage.getItem("biriq_email");

  const menuItems = [
    { label: "Home", to: "/", icon: Home, requireAuth: false },
    { label: "Shuruudaha", to: "/shuruudaha", icon: FileText, requireAuth: false },
    { label: "Lacag Celinta", to: "/lacag-celinta", icon: RotateCcw, requireAuth: false },
    { label: "Su'aalo / FAQ", to: "/faq", icon: HelpCircle, requireAuth: false },
    { label: "Contact", to: "/contact", icon: PhoneCall, requireAuth: false },
    { label: "Orders", to: "/orders", icon: Package, requireAuth: true },
    { label: "Profile", to: "/profile", icon: User, requireAuth: true },
  ];

  const handleLogout = () => {
    localStorage.removeItem("biriq_auth");
    localStorage.removeItem("biriq_phone");
    localStorage.removeItem("biriq_role");
    localStorage.removeItem("biriq_email");
    setOpen(false);
    navigate("/login");
  };

  const goDashboard = () => {
    setOpen(false);
    const role = localStorage.getItem("biriq_role");
    if (role === "admin") navigate("/admin");
    else navigate("/dashboard");
  };

  const handleMenuNav = (item) => {
    setOpen(false);
    if (item.requireAuth && !isLoggedIn) {
      navigate("/login");
      return;
    }
    navigate(item.to);
  };

  const isActive = (path) => location.pathname === path;

  return (
    <header className="bg-white sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 py-3">
        <div className="flex items-center justify-between gap-3">
          {/* ✅ LEFT: Menu + Logo */}
          <div className="flex items-center gap-2">
            {/* ✅ Drawer button works for mobile + iPad (hide only on lg and up) */}
            <button
              onClick={() => setOpen(true)}
              className="lg:hidden w-10 h-10 rounded-xl hover:bg-slate-100 flex items-center justify-center"
              aria-label="Open menu"
            >
              <Menu className="w-6 h-6 text-slate-800" strokeWidth={2.5} />
            </button>

            <Link to="/" className="flex items-center gap-2">
              <img
                src="/logo.png"
                alt="Biriq Store"
                className="w-9 h-9 object-contain"
              />
              <span className="font-extrabold tracking-wide text-slate-900">
                Biriq
              </span>
            </Link>
          </div>

          {/* ✅ Desktop Navigation starts at lg */}
          <nav className="hidden lg:flex items-center gap-10 text-sm font-medium text-slate-700">
            <Link to="/" className="hover:text-blue-600">Home</Link>
            <Link to="/shuruudaha" className="hover:text-blue-600">Shuruudaha</Link>
            <Link to="/lacag-celinta" className="hover:text-blue-600">Lacag Celinta</Link>
            <Link to="/faq" className="hover:text-blue-600">Su'aalo / FAQ</Link>
            <Link to="/contact" className="hover:text-blue-600">Contact</Link>
          </nav>

          {/* Right Actions */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* Notification */}
            <button className="relative w-10 h-10 rounded-xl hover:bg-slate-100 flex items-center justify-center">
              <Bell className="w-5 h-5 text-slate-700" />
              <span className="absolute -top-1 -right-1 min-w-[18px] h-[18px] px-1 rounded-full bg-blue-600 text-white text-[11px] font-bold flex items-center justify-center">
                2
              </span>
            </button>

            {/* Desktop logged-in label */}
            {isLoggedIn && (
              <span className="hidden xl:inline text-slate-700 text-sm font-semibold">
                Welcome, {phone || email || "User"}
              </span>
            )}

            {/* Desktop buttons */}
            <div className="hidden lg:flex items-center gap-3">
              {isLoggedIn ? (
                <>
                  <button
                    onClick={goDashboard}
                    className="bg-blue-600 text-white p-2 rounded-xl hover:bg-blue-700 transition"
                    title="Dashboard"
                  >
                    <FaUserCircle className="text-xl" />
                  </button>

                  <button
                    onClick={handleLogout}
                    className="bg-red-600 text-white px-5 py-2 rounded-xl font-semibold hover:bg-red-700 transition"
                  >
                    Logout
                  </button>
                </>
              ) : (
                <Link
                  to="/login"
                  className="bg-blue-600 text-white px-5 py-2 rounded-xl font-semibold hover:bg-blue-700 transition"
                >
                  Login
                </Link>
              )}
            </div>
          </div>
        </div>

        {/* Search Bar */}
        <div className="mt-3 flex items-center gap-3">
          <div className="flex-1">
            <div className="flex items-center bg-white border border-slate-200 rounded-xl overflow-hidden">
              <input
                type="text"
                placeholder="Search games, topups..."
                className="w-full px-4 py-3 outline-none text-sm"
              />
            </div>
          </div>

          <button className="w-12 h-12 rounded-xl bg-blue-600 hover:bg-blue-700 transition flex items-center justify-center">
            <Search className="w-5 h-5 text-white" />
          </button>
        </div>
      </div>

      <div className="border-t border-slate-200" />

      {/* ================= DRAWER (MOBILE + iPAD) ================= */}
      <div
        className={`fixed inset-0 z-50 lg:hidden transition ${
          open ? "visible" : "invisible"
        }`}
      >
        {/* Backdrop */}
        <div
          onClick={() => setOpen(false)}
          className={`absolute inset-0 bg-black/40 transition-opacity ${
            open ? "opacity-100" : "opacity-0"
          }`}
        />

        {/* Drawer from RIGHT */}
        <div
          className={`absolute right-0 top-0 h-full w-[82%] max-w-sm bg-slate-50 shadow-2xl transition-transform duration-300 ${
            open ? "translate-x-0" : "translate-x-full"
          }`}
        >
          {/* Header */}
          <div className="relative px-5 py-4">
            <div className="flex items-center gap-2">
              <img
                src="/logo.png"
                alt="Biriq Store"
                className="w-8 h-8 object-contain"
              />
              <div className="font-extrabold text-slate-900">Biriq</div>
            </div>

            <div className="mt-3 text-center font-extrabold text-slate-900 text-lg">
              Menu
            </div>

            <button
              onClick={() => setOpen(false)}
              className="absolute right-3 top-3 w-10 h-10 rounded-xl hover:bg-white flex items-center justify-center"
              aria-label="Close menu"
            >
              <X className="w-5 h-5 text-slate-700" />
            </button>
          </div>

          {/* Menu items */}
          <div className="px-5 pt-2">
            <div className="space-y-1">
              {menuItems.map((item) => {
                const Icon = item.icon;
                const active = isActive(item.to);

                return (
                  <button
                    key={item.label}
                    onClick={() => handleMenuNav(item)}
                    className={
                      "w-full flex items-center gap-3 px-4 py-3 rounded-xl text-left font-semibold transition " +
                      (active
                        ? "bg-white text-slate-900 shadow-sm"
                        : "text-slate-800 hover:bg-white/70")
                    }
                  >
                    <Icon className="w-5 h-5 text-slate-600" />
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </div>

            {/* ✅ Login button removed.
                Only show Dashboard/Logout if user is logged in. */}
            {isLoggedIn && (
              <div className="mt-6 space-y-3">
                <button
                  onClick={goDashboard}
                  className="w-full h-12 rounded-xl bg-blue-600 hover:bg-blue-700 transition text-white font-extrabold inline-flex items-center justify-center gap-2"
                >
                  <LayoutDashboard className="w-5 h-5" />
                  Dashboard
                </button>

                <button
                  onClick={handleLogout}
                  className="w-full h-12 rounded-xl bg-red-600 hover:bg-red-700 transition text-white font-extrabold inline-flex items-center justify-center gap-2"
                >
                  <LogOut className="w-5 h-5" />
                  Logout
                </button>
              </div>
            )}

            <div className="mt-8 text-xs text-slate-500 text-center">
              © {new Date().getFullYear()} Biriq Store
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}