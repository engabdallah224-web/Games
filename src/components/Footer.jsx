import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="bg-[#0b0f3b] text-white">
      {/* Top bar */}
      <div className="border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          {/* Brand */}
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-white/10 flex items-center justify-center">
              <svg
                viewBox="0 0 24 24"
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path d="M12 2l1.5 6L20 10l-6.5 2L12 18l-1.5-6L4 10l6.5-2L12 2z" />
              </svg>
            </div>
            <div className="font-extrabold tracking-wide text-lg">Biriq</div>
          </div>

          {/* Social */}
          <div className="flex items-center gap-3">
            <SocialIcon
              label="Telegram"
              href="#"
              icon={
                <svg viewBox="0 0 24 24" className="w-5 h-5" fill="currentColor">
                  <path d="M9.7 14.6l-.4 5.6c.6 0 .8-.2 1.1-.5l2.6-2.5 5.4 4c1 .6 1.7.3 2-.9l3.6-16.8c.4-1.6-.6-2.3-1.9-1.8L2.2 9.3C.7 9.9.7 10.7 1.9 11l5.5 1.7L20 5.3c.6-.4 1.2-.2.7.2" />
                </svg>
              }
            />
            <SocialIcon
              label="Twitter/X"
              href="#"
              icon={
                <svg viewBox="0 0 24 24" className="w-5 h-5" fill="currentColor">
                  <path d="M18.9 2H22l-6.8 7.8L23 22h-6.7l-5.2-6.6L5.3 22H2l7.3-8.4L1 2h6.8l4.7 6.1L18.9 2zm-1.2 18h1.7L6.7 3.9H5l12.7 16.1z" />
                </svg>
              }
            />
            <SocialIcon
              label="TikTok"
              href="#"
              icon={
                <svg viewBox="0 0 24 24" className="w-5 h-5" fill="currentColor">
                  <path d="M16.7 2c.4 2.6 1.9 4.2 4.3 4.4v3.1c-1.5.1-2.9-.4-4.2-1.2v6.6c0 4-3.2 7.2-7.2 7.2S2.4 19 2.4 15c0-4 3.2-7.2 7.2-7.2.4 0 .9 0 1.3.1v3.3c-.4-.1-.8-.2-1.3-.2-2.2 0-4 1.8-4 4s1.8 4 4 4 4-1.8 4-4V2h3.8z" />
                </svg>
              }
            />
            <SocialIcon
              label="Kick"
              href="#"
              icon={
                <svg viewBox="0 0 24 24" className="w-5 h-5" fill="currentColor">
                  <path d="M4 4h10v4h-2v2h2v4h-2v2h2v4H4V4zm6 6V8H8v8h2v-2h2v-4h-2zM18 10h2v4h-2v-4z" />
                </svg>
              }
            />
          </div>
        </div>
      </div>

      {/* Main footer */}
      <div className="max-w-7xl mx-auto px-4 py-10">
        {/* Mobile: text kor + 2-column links */}
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-10">
          {/* About */}
          <div className="lg:col-span-1 text-center lg:text-left">
            <div className="text-sm text-white/70 leading-relaxed max-w-md mx-auto lg:mx-0">
              Fast & secure gaming top-ups for your favorite games. Instant
              delivery, trusted support.
            </div>
          </div>

          {/* Links wrapper (mobile 2 columns) */}
          <div className="lg:col-span-3 grid grid-cols-2 sm:grid-cols-3 gap-8">
            <FooterCol
              title="Company"
              links={[
                { label: "Home", to: "/" },
                { label: "Shuruudaha", to: "/shuruudaha" },
                { label: "Lacag Celinta", to: "/lacag-celinta" },
                { label: "Su'aalo / FAQ", to: "/faq" },
              ]}
            />

            <FooterCol
              title="Services"
              links={[
                { label: "Top-ups", to: "/" },
                { label: "Web design", to: "/" },
                { label: "Logo design", to: "/" },
                { label: "Banner design", to: "/" },
              ]}
            />

            <FooterCol
              title="Account"
              links={[
                { label: "Profile", to: "/dashboard" },
                { label: "My account", to: "/dashboard" },
                { label: "Preferences", to: "/dashboard" },
                { label: "Purchase", to: "/dashboard" },
              ]}
            />
          </div>

          {/* Subscribe */}
          <div className="lg:col-span-1">
            <h4 className="font-bold mb-3 text-center lg:text-left">Subscribe</h4>
            <div className="space-y-3 max-w-md mx-auto lg:mx-0">
              <input
                type="email"
                placeholder="Enter your email"
                className="w-full h-11 rounded-md bg-white/5 border border-white/15 px-3 outline-none focus:border-white/30"
              />
              <button className="w-full h-11 rounded-md bg-white text-[#0b0f3b] font-extrabold hover:bg-white/90 transition">
                Subscribe
              </button>
              <div className="text-xs text-white/60 text-center lg:text-left">
                By subscribing, you agree to receive updates.
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="text-xs text-white/60 text-center sm:text-left">
            © {new Date().getFullYear()} Biriq. All rights reserved.
          </div>

          <div className="flex items-center gap-4 text-xs text-white/70">
            <Link className="hover:text-white" to="/privacy">
              Privacy policy
            </Link>
            <Link className="hover:text-white" to="/terms">
              Terms & condition
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, links }) {
  return (
    <div>
      <h4 className="font-bold mb-3">{title}</h4>
      <ul className="space-y-2 text-sm text-white/70">
        {links.map((l) => (
          <li key={l.label}>
            <Link to={l.to} className="hover:text-white transition">
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

function SocialIcon({ href, icon, label }) {
  return (
    <a
      href={href}
      aria-label={label}
      className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 transition flex items-center justify-center"
    >
      {icon}
    </a>
  );
}
