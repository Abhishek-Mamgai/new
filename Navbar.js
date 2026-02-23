// components/Navbar.js
import Link from "next/link";
import { motion } from "framer-motion";
import { useAuth } from "../context/AuthContext";
import Button from "./Button";

export default function Navbar() {
  const { user, profile, logout } = useAuth();

  return (
    <motion.nav
      initial={{ y: -60, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="fixed top-0 left-0 right-0 z-50 backdrop-blur-lg bg-black/30 border-b border-white/10"
    >
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <span className="text-2xl">🌱</span>
          <span className="text-white font-bold text-xl tracking-tight">
            Feed<span className="text-emerald-400">Forward</span>
          </span>
        </Link>

        <div className="flex items-center gap-4">
          {user ? (
            <>
              {profile?.role === "donor" && (
                <Link href="/donor-dashboard" className="text-white/70 hover:text-white text-sm transition-colors">
                  Dashboard
                </Link>
              )}
              {profile?.role === "ngo" && (
                <Link href="/ngo-dashboard" className="text-white/70 hover:text-white text-sm transition-colors">
                  NGO Hub
                </Link>
              )}
              <Link href="/volunteer-list" className="text-white/70 hover:text-white text-sm transition-colors">
                Volunteers
              </Link>
              <div className="flex items-center gap-3">
                {user.photoURL && (
                  <img src={user.photoURL} alt="avatar" className="w-8 h-8 rounded-full border border-white/30" />
                )}
                <span className="text-white/60 text-sm capitalize">{profile?.role}</span>
                <Button variant="ghost" onClick={logout} className="text-xs px-3 py-1.5">
                  Sign Out
                </Button>
              </div>
            </>
          ) : (
            <Link href="/login">
              <Button variant="primary">Get Started</Button>
            </Link>
          )}
        </div>
      </div>
    </motion.nav>
  );
}
