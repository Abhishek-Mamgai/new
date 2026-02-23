// pages/volunteer-list.js
import { motion } from "framer-motion";
import MainLayout from "../layouts/MainLayout";
import VolunteerList from "../components/VolunteerList";
import GlassCard from "../components/GlassCard";
import Button from "../components/Button";
import { useAuth } from "../context/AuthContext";
import { useRouter } from "next/router";

export default function VolunteerListPage() {
  const { user, profile } = useAuth();
  const router = useRouter();

  return (
    <MainLayout>
      <div className="max-w-5xl mx-auto px-6 py-10 space-y-10">
        {/* Hero */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center space-y-4"
        >
          <motion.div
            animate={{ y: [0, -8, 0] }}
            transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
            className="text-6xl"
          >
            🤝
          </motion.div>
          <h1 className="text-4xl font-bold text-white">
            Human Aid <span className="text-emerald-400">Volunteers</span>
          </h1>
          <p className="text-white/50 max-w-xl mx-auto">
            Dedicated individuals working on the ground to bridge the gap between food donors and communities in need.
          </p>
        </motion.div>

        {/* CTA for non-volunteers */}
        {(!user || profile?.role !== "volunteer") && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <GlassCard className="p-6 bg-gradient-to-r from-emerald-500/10 to-sky-500/10 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div>
                <h3 className="text-white font-bold text-lg">Want to make a difference?</h3>
                <p className="text-white/50 text-sm">Register as a volunteer and start helping your community today.</p>
              </div>
              <Button
                variant="primary"
                onClick={() => router.push("/login")}
                className="whitespace-nowrap"
              >
                Join as Volunteer
              </Button>
            </GlassCard>
          </motion.div>
        )}

        {/* Impact Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
          className="grid grid-cols-3 gap-4 text-center"
        >
          {[
            { emoji: "🍽️", label: "Meals Delivered", value: "12,400+" },
            { emoji: "🌍", label: "Communities Served", value: "38" },
            { emoji: "⏱️", label: "Avg. Response Time", value: "< 2hrs" },
          ].map((s) => (
            <GlassCard key={s.label} className="p-5">
              <div className="text-2xl mb-1">{s.emoji}</div>
              <div className="text-xl font-bold text-white">{s.value}</div>
              <div className="text-white/40 text-xs mt-1">{s.label}</div>
            </GlassCard>
          ))}
        </motion.div>

        {/* Volunteer List */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25 }}
        >
          <h2 className="text-xl font-bold text-white mb-5">🌟 Our Volunteers</h2>
          <VolunteerList />
        </motion.div>
      </div>
    </MainLayout>
  );
}
