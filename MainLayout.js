// layouts/MainLayout.js
import { motion } from "framer-motion";
import Navbar from "../components/Navbar";

const pageVariants = {
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.45, ease: "easeOut" } },
  exit: { opacity: 0, y: -16, transition: { duration: 0.25 } },
};

export default function MainLayout({ children }) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-emerald-950 to-slate-900 relative overflow-hidden">
      {/* Background orbs */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -top-40 -left-40 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl" />
        <div className="absolute top-1/2 -right-40 w-80 h-80 bg-sky-500/10 rounded-full blur-3xl" />
        <div className="absolute -bottom-20 left-1/3 w-72 h-72 bg-teal-500/10 rounded-full blur-3xl" />
      </div>

      <Navbar />

      <motion.main
        variants={pageVariants}
        initial="initial"
        animate="animate"
        exit="exit"
        className="relative z-10 pt-20 min-h-screen"
      >
        {children}
      </motion.main>

      <footer className="relative z-10 border-t border-white/10 py-8 text-center">
        <p className="text-white/30 text-sm">
          🌱 FeedForward — Fighting food insecurity, one donation at a time.
        </p>
      </footer>
    </div>
  );
}
