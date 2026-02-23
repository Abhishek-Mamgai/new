// components/AnnouncementCard.js
import { motion } from "framer-motion";
import GlassCard from "./GlassCard";
import Button from "./Button";

const statusColors = {
  open: "bg-emerald-500/20 text-emerald-300 border-emerald-500/30",
  accepted: "bg-sky-500/20 text-sky-300 border-sky-500/30",
  completed: "bg-purple-500/20 text-purple-300 border-purple-500/30",
};

export default function AnnouncementCard({ announcement, onAccept, onMarkReceived, showActions = false }) {
  const { id, foodType, quantity, location, status, donorName, createdAt } = announcement;

  return (
    <motion.div
      layoutId={`announcement-${id}`}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      layout
    >
      <GlassCard className="p-5 space-y-3">
        <div className="flex items-start justify-between">
          <div>
            <h3 className="text-white font-semibold text-lg">{foodType}</h3>
            <p className="text-white/50 text-sm">{donorName || "Anonymous Donor"}</p>
          </div>
          <span className={`text-xs px-3 py-1 rounded-full border font-medium capitalize ${statusColors[status]}`}>
            {status}
          </span>
        </div>

        <div className="grid grid-cols-2 gap-3 text-sm">
          <div className="bg-white/5 rounded-xl p-3">
            <p className="text-white/40 text-xs mb-1">Quantity</p>
            <p className="text-white font-medium">{quantity}</p>
          </div>
          <div className="bg-white/5 rounded-xl p-3">
            <p className="text-white/40 text-xs mb-1">Location</p>
            <p className="text-white font-medium truncate">{location}</p>
          </div>
        </div>

        {createdAt?.toDate && (
          <p className="text-white/30 text-xs">
            Posted {createdAt.toDate().toLocaleDateString()}
          </p>
        )}

        {showActions && (
          <div className="flex gap-2 pt-1">
            {status === "open" && onAccept && (
              <Button variant="secondary" onClick={() => onAccept(id)} className="flex-1 text-xs">
                Accept Pickup
              </Button>
            )}
            {status === "accepted" && onMarkReceived && (
              <Button variant="primary" onClick={() => onMarkReceived(id)} className="flex-1 text-xs">
                ✓ Mark Received
              </Button>
            )}
          </div>
        )}
      </GlassCard>
    </motion.div>
  );
}
