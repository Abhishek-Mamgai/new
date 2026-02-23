// components/Button.js
import { motion } from "framer-motion";

const variants = {
  primary: "bg-emerald-500 hover:bg-emerald-400 text-white shadow-emerald-500/30",
  secondary: "bg-sky-500 hover:bg-sky-400 text-white shadow-sky-500/30",
  ghost: "bg-white/10 hover:bg-white/20 text-white border border-white/20",
  danger: "bg-red-500/80 hover:bg-red-400 text-white",
};

export default function Button({ children, variant = "primary", className = "", ...props }) {
  return (
    <motion.button
      whileHover={{ scale: 1.03 }}
      whileTap={{ scale: 0.97 }}
      className={`px-5 py-2.5 rounded-xl font-semibold text-sm shadow-lg transition-colors duration-200 ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </motion.button>
  );
}
