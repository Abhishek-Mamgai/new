// pages/login.js
import { useState } from "react";
import { useRouter } from "next/router";
import { motion, AnimatePresence } from "framer-motion";
import { useAuth } from "../context/AuthContext";
import Button from "../components/Button";
import GlassCard from "../components/GlassCard";

const roles = [
  { id: "donor", label: "Food Donor", emoji: "🍱", desc: "Share surplus food with communities" },
  { id: "ngo", label: "NGO", emoji: "🏢", desc: "Coordinate food distribution" },
  { id: "volunteer", label: "Volunteer", emoji: "🤝", desc: "Help transport & distribute food" },
];

export default function LoginPage() {
  const { loginWithGoogle, loginWithEmail, registerWithEmail } = useAuth();
  const router = useRouter();

  const [selectedRole, setSelectedRole] = useState("donor");
  const [mode, setMode] = useState("login"); // "login" | "register"
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  function getDashboard(role) {
    if (role === "donor") return "/donor-dashboard";
    if (role === "ngo") return "/ngo-dashboard";
    return "/volunteer-list";
  }

  async function handleGoogle() {
    setLoading(true);
    setError("");
    try {
      await loginWithGoogle(selectedRole);
      router.push(getDashboard(selectedRole));
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  }

  async function handleEmailSubmit(e) {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      if (mode === "register") {
        await registerWithEmail(email, password, selectedRole, name);
      } else {
        await loginWithEmail(email, password);
      }
      router.push(getDashboard(selectedRole));
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-emerald-950 to-slate-900 flex items-center justify-center p-6 relative overflow-hidden">
      {/* Background orbs */}
      <div className="absolute -top-32 -left-32 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-80 h-80 bg-sky-500/10 rounded-full blur-3xl pointer-events-none" />

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="w-full max-w-md"
      >
        {/* Logo */}
        <div className="text-center mb-8">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", delay: 0.2 }}
            className="text-5xl mb-3"
          >
            🌱
          </motion.div>
          <h1 className="text-3xl font-bold text-white">
            Feed<span className="text-emerald-400">Forward</span>
          </h1>
          <p className="text-white/50 mt-1 text-sm">Nourishing communities, reducing waste.</p>
        </div>

        <GlassCard className="p-7 space-y-6">
          {/* Role Selector */}
          <div>
            <p className="text-white/60 text-xs font-medium uppercase tracking-widest mb-3">I am joining as</p>
            <div className="grid grid-cols-3 gap-2">
              {roles.map((r) => (
                <motion.button
                  key={r.id}
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={() => setSelectedRole(r.id)}
                  className={`p-3 rounded-xl text-center transition-all duration-200 border ${
                    selectedRole === r.id
                      ? "bg-emerald-500/20 border-emerald-400/50 shadow-lg shadow-emerald-500/20"
                      : "bg-white/5 border-white/10 hover:bg-white/10"
                  }`}
                >
                  <div className="text-2xl mb-1">{r.emoji}</div>
                  <div className="text-white text-xs font-semibold">{r.label}</div>
                </motion.button>
              ))}
            </div>
            <p className="text-white/40 text-xs mt-2 text-center">
              {roles.find((r) => r.id === selectedRole)?.desc}
            </p>
          </div>

          {/* Google Sign In */}
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={handleGoogle}
            disabled={loading}
            className="w-full flex items-center justify-center gap-3 bg-white text-gray-800 font-semibold py-3 rounded-xl shadow-lg hover:shadow-xl transition-shadow disabled:opacity-50"
          >
            <svg width="18" height="18" viewBox="0 0 48 48">
              <path fill="#FFC107" d="M43.6 20H24v8h11.3C33.7 33.6 29.3 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3 0 5.7 1.1 7.8 2.9L37 9.7C33.6 6.7 29 5 24 5 12.9 5 4 13.9 4 25s8.9 20 20 20 20-8.9 20-20c0-1.4-.1-2.7-.4-4z"/>
              <path fill="#FF3D00" d="M6.3 15.3 l6.3 4.6C14.3 16.4 18.8 13 24 13c3 0 5.7 1.1 7.8 2.9L37 9.7C33.6 6.7 29 5 24 5c-7.7 0-14.3 4.2-17.7 10.3z"/>
              <path fill="#4CAF50" d="M24 45c5 0 9.5-1.7 13-4.5l-6-5.2C29.3 36.8 26.8 37.6 24 37.6c-5.2 0-9.6-3.5-11.2-8.2L6.4 34C9.9 40.6 16.5 45 24 45z"/>
              <path fill="#1976D2" d="M43.6 20H24v8h11.3c-.8 2.4-2.2 4.4-4 5.8l6 5.2C40.5 36 44 30.8 44 25c0-1.4-.1-2.7-.4-4z"/>
            </svg>
            {loading ? "Signing in..." : "Continue with Google"}
          </motion.button>

          {/* Divider */}
          <div className="flex items-center gap-3">
            <div className="flex-1 h-px bg-white/10" />
            <span className="text-white/30 text-xs">or use email</span>
            <div className="flex-1 h-px bg-white/10" />
          </div>

          {/* Email Form */}
          <form onSubmit={handleEmailSubmit} className="space-y-3">
            <AnimatePresence>
              {mode === "register" && (
                <motion.input
                  key="name"
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  type="text"
                  placeholder="Full Name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                  className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-3 text-white placeholder-white/30 text-sm focus:outline-none focus:border-emerald-400/60 transition-colors"
                />
              )}
            </AnimatePresence>
            <input
              type="email"
              placeholder="Email address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-3 text-white placeholder-white/30 text-sm focus:outline-none focus:border-emerald-400/60 transition-colors"
            />
            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-3 text-white placeholder-white/30 text-sm focus:outline-none focus:border-emerald-400/60 transition-colors"
            />

            {error && (
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-red-400 text-xs text-center"
              >
                {error}
              </motion.p>
            )}

            <Button type="submit" variant="primary" className="w-full" disabled={loading}>
              {loading ? "Please wait..." : mode === "login" ? "Sign In" : "Create Account"}
            </Button>
          </form>

          <p className="text-center text-white/40 text-xs">
            {mode === "login" ? "Don't have an account?" : "Already have an account?"}{" "}
            <button
              onClick={() => setMode(mode === "login" ? "register" : "login")}
              className="text-emerald-400 hover:text-emerald-300 transition-colors"
            >
              {mode === "login" ? "Sign up" : "Sign in"}
            </button>
          </p>
        </GlassCard>
      </motion.div>
    </div>
  );
}
