// pages/ngo-dashboard.js
import { useState, useEffect } from "react";
import { motion, AnimatePresence, LayoutGroup } from "framer-motion";
import MainLayout from "../layouts/MainLayout";
import GlassCard from "../components/GlassCard";
import Button from "../components/Button";
import AnnouncementCard from "../components/AnnouncementCard";
import VolunteerList from "../components/VolunteerList";
import Certificate from "../components/Certificate";
import { useAuth } from "../context/AuthContext";
import { subscribeToAnnouncements, updateAnnouncementStatus, issueCertificate, getCertificates } from "../services/db";

const tabs = ["Live Feed", "Volunteer Directory", "Certificates"];

export default function NgoDashboard() {
  const { user, profile } = useAuth();
  const [activeTab, setActiveTab] = useState("Live Feed");
  const [announcements, setAnnouncements] = useState([]);
  const [certificates, setCertificates] = useState([]);
  const [selectedCert, setSelectedCert] = useState(null);

  useEffect(() => {
    const unsub = subscribeToAnnouncements(setAnnouncements);
    return unsub;
  }, []);

  useEffect(() => {
    if (user && activeTab === "Certificates") {
      getCertificates(user.uid).then(setCertificates);
    }
  }, [activeTab, user]);

  async function handleAccept(id) {
    await updateAnnouncementStatus(id, "accepted", { ngoId: user.uid });
  }

  async function handleMarkReceived(id) {
    const ann = announcements.find((a) => a.id === id);
    await updateAnnouncementStatus(id, "completed");
    const cert = await issueCertificate({
      issuedTo: ann.donorId,
      ngoId: user.uid,
      announcementId: id,
      foodType: ann.foodType,
      quantity: ann.quantity,
      donorName: ann.donorName,
    });
    getCertificates(user.uid).then(setCertificates);
    setActiveTab("Certificates");
  }

  const open = announcements.filter((a) => a.status === "open");
  const accepted = announcements.filter((a) => a.status === "accepted");
  const completed = announcements.filter((a) => a.status === "completed");

  return (
    <MainLayout>
      <div className="max-w-6xl mx-auto px-6 py-10 space-y-8">
        {/* Header */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <h1 className="text-3xl font-bold text-white">
            NGO <span className="text-sky-400">Command Hub</span>
          </h1>
          <p className="text-white/50 mt-1">Coordinate food pickups, manage volunteers, issue certificates.</p>
        </motion.div>

        {/* Stats Strip */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="grid grid-cols-3 gap-4"
        >
          {[
            { label: "Available", value: open.length, color: "text-emerald-400", bg: "from-emerald-500/20 to-transparent" },
            { label: "In Progress", value: accepted.length, color: "text-sky-400", bg: "from-sky-500/20 to-transparent" },
            { label: "Completed", value: completed.length, color: "text-purple-400", bg: "from-purple-500/20 to-transparent" },
          ].map((s) => (
            <GlassCard key={s.label} className={`p-5 text-center bg-gradient-to-br ${s.bg}`}>
              <div className={`text-3xl font-bold ${s.color}`}>{s.value}</div>
              <div className="text-white/40 text-sm mt-1">{s.label}</div>
            </GlassCard>
          ))}
        </motion.div>

        {/* Tab Bar */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="flex gap-2 p-1 bg-white/5 rounded-xl border border-white/10 w-fit"
        >
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className="relative px-5 py-2 text-sm font-medium rounded-lg transition-colors"
            >
              {activeTab === tab && (
                <motion.div
                  layoutId="tab-indicator"
                  className="absolute inset-0 bg-white/15 rounded-lg"
                />
              )}
              <span className={`relative z-10 ${activeTab === tab ? "text-white" : "text-white/40"}`}>
                {tab}
              </span>
            </button>
          ))}
        </motion.div>

        {/* Tab Content */}
        <AnimatePresence mode="wait">
          {activeTab === "Live Feed" && (
            <motion.div
              key="feed"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
            >
              <LayoutGroup>
                {/* Open Announcements */}
                <div className="mb-8">
                  <h3 className="text-white/60 text-xs font-medium uppercase tracking-widest mb-4 flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                    Available ({open.length})
                  </h3>
                  {open.length === 0 ? (
                    <GlassCard className="p-8 text-center">
                      <p className="text-3xl mb-2">🌿</p>
                      <p className="text-white/40">No open announcements at the moment.</p>
                    </GlassCard>
                  ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                      <AnimatePresence>
                        {open.map((a) => (
                          <AnnouncementCard
                            key={a.id}
                            announcement={a}
                            onAccept={handleAccept}
                            showActions
                          />
                        ))}
                      </AnimatePresence>
                    </div>
                  )}
                </div>

                {/* Accepted */}
                {accepted.length > 0 && (
                  <div className="mb-8">
                    <h3 className="text-white/60 text-xs font-medium uppercase tracking-widest mb-4 flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-sky-400 animate-pulse" />
                      In Progress ({accepted.length})
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                      <AnimatePresence>
                        {accepted.map((a) => (
                          <AnnouncementCard
                            key={a.id}
                            announcement={a}
                            onMarkReceived={handleMarkReceived}
                            showActions
                          />
                        ))}
                      </AnimatePresence>
                    </div>
                  </div>
                )}

                {/* Completed */}
                {completed.length > 0 && (
                  <div>
                    <h3 className="text-white/60 text-xs font-medium uppercase tracking-widest mb-4 flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-purple-400" />
                      Completed ({completed.length})
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                      {completed.map((a) => (
                        <AnnouncementCard key={a.id} announcement={a} />
                      ))}
                    </div>
                  </div>
                )}
              </LayoutGroup>
            </motion.div>
          )}

          {activeTab === "Volunteer Directory" && (
            <motion.div
              key="volunteers"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
            >
              <h3 className="text-white font-semibold mb-5">🤝 Human Aid Volunteers</h3>
              <VolunteerList />
            </motion.div>
          )}

          {activeTab === "Certificates" && (
            <motion.div
              key="certs"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
              className="space-y-6"
            >
              <h3 className="text-white font-semibold">🏅 Issued Certificates</h3>
              {certificates.length === 0 ? (
                <GlassCard className="p-8 text-center">
                  <p className="text-3xl mb-2">📜</p>
                  <p className="text-white/40">No certificates issued yet. Mark a donation as received to generate one.</p>
                </GlassCard>
              ) : (
                <div className="space-y-10">
                  {certificates.map((cert) => (
                    <div key={cert.id}>
                      <Certificate
                        donorName={cert.donorName}
                        foodType={cert.foodType}
                        quantity={cert.quantity}
                        date={cert.date}
                        certificateId={cert.id}
                      />
                    </div>
                  ))}
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </MainLayout>
  );
}
