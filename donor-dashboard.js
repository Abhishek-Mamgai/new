// pages/donor-dashboard.js
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import MainLayout from "../layouts/MainLayout";
import GlassCard from "../components/GlassCard";
import Button from "../components/Button";
import { useAuth } from "../context/AuthContext";
import { createAnnouncement, getAnnouncements } from "../services/db";

const foodCategories = ["Cooked Meals", "Packaged Food", "Fresh Produce", "Bakery", "Dairy", "Beverages", "Other"];

function SuccessMotion({ onDone }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.5 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0 }}
      transition={{ type: "spring", duration: 0.6 }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm"
      onClick={onDone}
    >
      <motion.div className="text-center space-y-4">
        <motion.div
          animate={{ rotate: [0, -10, 10, -10, 0], scale: [1, 1.2, 1] }}
          transition={{ duration: 0.8 }}
          className="text-8xl"
        >
          🎉
        </motion.div>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="text-3xl font-bold text-white"
        >
          Announcement Posted!
        </motion.h2>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="text-white/60"
        >
          NGOs will be notified of your donation. Thank you! 🌱
        </motion.p>
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
        >
          <Button variant="primary" onClick={onDone}>Continue</Button>
        </motion.div>
      </motion.div>
    </motion.div>
  );
}

export default function DonorDashboard() {
  const { user, profile } = useAuth();
  const [form, setForm] = useState({ foodType: "Cooked Meals", quantity: "", location: "", notes: "" });
  const [submitting, setSubmitting] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [myAnnouncements, setMyAnnouncements] = useState([]);

  useEffect(() => {
    if (!user) return;
    getAnnouncements().then((all) =>
      setMyAnnouncements(all.filter((a) => a.donorId === user.uid))
    );
  }, [user, showSuccess]);

  async function handleSubmit(e) {
    e.preventDefault();
    if (!form.quantity || !form.location) return;
    setSubmitting(true);
    try {
      await createAnnouncement({
        ...form,
        donorId: user.uid,
        donorName: profile?.name || user.displayName || "Anonymous",
      });
      setForm({ foodType: "Cooked Meals", quantity: "", location: "", notes: "" });
      setShowSuccess(true);
    } finally {
      setSubmitting(false);
    }
  }

  const stats = {
    total: myAnnouncements.length,
    active: myAnnouncements.filter((a) => a.status === "open" || a.status === "accepted").length,
    completed: myAnnouncements.filter((a) => a.status === "completed").length,
  };

  return (
    <MainLayout>
      <AnimatePresence>
        {showSuccess && <SuccessMotion onDone={() => setShowSuccess(false)} />}
      </AnimatePresence>

      <div className="max-w-5xl mx-auto px-6 py-10 space-y-10">
        {/* Header */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <h1 className="text-3xl font-bold text-white">
            Welcome back, <span className="text-emerald-400">{profile?.name?.split(" ")[0] || "Donor"}</span> 👋
          </h1>
          <p className="text-white/50 mt-1">Share surplus food and make a difference today.</p>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="grid grid-cols-3 gap-4"
        >
          {[
            { label: "Total Donations", value: stats.total, emoji: "📦" },
            { label: "Active", value: stats.active, emoji: "🔄" },
            { label: "Completed", value: stats.completed, emoji: "✅" },
          ].map((s) => (
            <GlassCard key={s.label} className="p-5 text-center">
              <div className="text-3xl mb-1">{s.emoji}</div>
              <div className="text-3xl font-bold text-white">{s.value}</div>
              <div className="text-white/40 text-sm mt-1">{s.label}</div>
            </GlassCard>
          ))}
        </motion.div>

        {/* Announcement Form */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <h2 className="text-xl font-bold text-white mb-4">🍱 Create Food Announcement</h2>
          <GlassCard className="p-7">
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="text-white/60 text-xs font-medium uppercase tracking-widest block mb-2">
                    Food Category
                  </label>
                  <select
                    value={form.foodType}
                    onChange={(e) => setForm({ ...form, foodType: e.target.value })}
                    className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-emerald-400/60 transition-colors"
                  >
                    {foodCategories.map((c) => (
                      <option key={c} value={c} className="bg-slate-800">
                        {c}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="text-white/60 text-xs font-medium uppercase tracking-widest block mb-2">
                    Quantity
                  </label>
                  <input
                    type="text"
                    placeholder="e.g., 50 servings, 5 kg"
                    value={form.quantity}
                    onChange={(e) => setForm({ ...form, quantity: e.target.value })}
                    required
                    className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-3 text-white placeholder-white/30 text-sm focus:outline-none focus:border-emerald-400/60 transition-colors"
                  />
                </div>
              </div>

              <div>
                <label className="text-white/60 text-xs font-medium uppercase tracking-widest block mb-2">
                  Pickup Location
                </label>
                <input
                  type="text"
                  placeholder="Full address or landmark"
                  value={form.location}
                  onChange={(e) => setForm({ ...form, location: e.target.value })}
                  required
                  className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-3 text-white placeholder-white/30 text-sm focus:outline-none focus:border-emerald-400/60 transition-colors"
                />
              </div>

              <div>
                <label className="text-white/60 text-xs font-medium uppercase tracking-widest block mb-2">
                  Additional Notes
                </label>
                <textarea
                  placeholder="Dietary info, pickup window, special instructions..."
                  value={form.notes}
                  onChange={(e) => setForm({ ...form, notes: e.target.value })}
                  rows={3}
                  className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-3 text-white placeholder-white/30 text-sm focus:outline-none focus:border-emerald-400/60 transition-colors resize-none"
                />
              </div>

              <Button type="submit" variant="primary" disabled={submitting} className="w-full py-3">
                {submitting ? "Posting..." : "🚀 Post Announcement"}
              </Button>
            </form>
          </GlassCard>
        </motion.div>

        {/* My Announcements */}
        {myAnnouncements.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <h2 className="text-xl font-bold text-white mb-4">📋 My Announcements</h2>
            <div className="space-y-3">
              {myAnnouncements.map((a) => (
                <GlassCard key={a.id} className="p-4 flex items-center justify-between gap-4">
                  <div>
                    <p className="text-white font-medium">{a.foodType} — {a.quantity}</p>
                    <p className="text-white/40 text-sm">{a.location}</p>
                  </div>
                  <span className={`text-xs px-3 py-1 rounded-full border capitalize font-medium ${
                    a.status === "open" ? "bg-emerald-500/20 text-emerald-300 border-emerald-500/30" :
                    a.status === "accepted" ? "bg-sky-500/20 text-sky-300 border-sky-500/30" :
                    "bg-purple-500/20 text-purple-300 border-purple-500/30"
                  }`}>
                    {a.status}
                  </span>
                </GlassCard>
              ))}
            </div>
          </motion.div>
        )}
      </div>
    </MainLayout>
  );
}
