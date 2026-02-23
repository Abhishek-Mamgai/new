// components/VolunteerList.js
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { getVolunteers } from "../services/db";
import GlassCard from "./GlassCard";

export default function VolunteerList() {
  const [volunteers, setVolunteers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getVolunteers().then((v) => {
      setVolunteers(v);
      setLoading(false);
    });
  }, []);

  if (loading) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {[...Array(3)].map((_, i) => (
          <div key={i} className="h-28 rounded-2xl bg-white/5 animate-pulse" />
        ))}
      </div>
    );
  }

  if (volunteers.length === 0) {
    return (
      <GlassCard className="p-8 text-center">
        <p className="text-5xl mb-3">🤝</p>
        <p className="text-white/50">No volunteers registered yet.</p>
      </GlassCard>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
      <AnimatePresence>
        {volunteers.map((v, i) => (
          <motion.div
            key={v.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.08 }}
          >
            <GlassCard className="p-5 flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-emerald-400 to-sky-400 flex items-center justify-center text-white font-bold text-lg flex-shrink-0">
                {v.photoURL ? (
                  <img src={v.photoURL} alt={v.name} className="w-full h-full rounded-full object-cover" />
                ) : (
                  v.name?.[0]?.toUpperCase() || "V"
                )}
              </div>
              <div className="min-w-0">
                <p className="text-white font-semibold truncate">{v.name || "Volunteer"}</p>
                <p className="text-white/40 text-sm truncate">{v.email}</p>
                <span className="inline-block mt-1 text-xs px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                  Available
                </span>
              </div>
            </GlassCard>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
