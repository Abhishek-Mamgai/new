// components/Certificate.js
import { useRef } from "react";
import { motion } from "framer-motion";
import Button from "./Button";

export default function Certificate({ donorName, foodType, quantity, date, certificateId }) {
  const svgRef = useRef(null);

  const formattedDate = date
    ? new Date(date.seconds ? date.seconds * 1000 : date).toLocaleDateString("en-US", {
        year: "numeric",
        month: "long",
        day: "numeric",
      })
    : new Date().toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" });

  function downloadCertificate() {
    const svgEl = svgRef.current;
    if (!svgEl) return;
    const serializer = new XMLSerializer();
    const svgStr = serializer.serializeToString(svgEl);
    const blob = new Blob([svgStr], { type: "image/svg+xml" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `FeedForward-Certificate-${certificateId || "cert"}.svg`;
    a.click();
    URL.revokeObjectURL(url);
  }

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5, type: "spring" }}
      className="space-y-4"
    >
      <svg
        ref={svgRef}
        width="700"
        height="480"
        viewBox="0 0 700 480"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full max-w-2xl mx-auto rounded-2xl shadow-2xl"
      >
        {/* Background */}
        <defs>
          <linearGradient id="bg" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#0f2027" />
            <stop offset="50%" stopColor="#1a3a2a" />
            <stop offset="100%" stopColor="#0c1a2e" />
          </linearGradient>
          <linearGradient id="accent" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#10b981" />
            <stop offset="100%" stopColor="#38bdf8" />
          </linearGradient>
          <linearGradient id="gold" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#fbbf24" />
            <stop offset="100%" stopColor="#f59e0b" />
          </linearGradient>
        </defs>

        <rect width="700" height="480" fill="url(#bg)" rx="20" />

        {/* Decorative border */}
        <rect x="12" y="12" width="676" height="456" fill="none" stroke="url(#accent)" strokeWidth="1.5" rx="14" opacity="0.5" />
        <rect x="20" y="20" width="660" height="440" fill="none" stroke="white" strokeWidth="0.5" rx="12" opacity="0.1" />

        {/* Corner ornaments */}
        {[[30,30],[670,30],[30,450],[670,450]].map(([x,y], i) => (
          <g key={i} transform={`translate(${x},${y}) rotate(${i*90})`}>
            <path d="M0,0 L20,0 L20,2 L2,2 L2,20 L0,20 Z" fill="url(#accent)" opacity="0.6" />
          </g>
        ))}

        {/* Header */}
        <text x="350" y="65" textAnchor="middle" fontFamily="Georgia, serif" fontSize="13" fill="url(#accent)" letterSpacing="5">
          FEEDFORWARD FOUNDATION
        </text>
        <line x1="150" y1="78" x2="550" y2="78" stroke="url(#accent)" strokeWidth="0.5" opacity="0.5" />

        {/* Medal icon area */}
        <circle cx="350" cy="118" r="32" fill="none" stroke="url(#gold)" strokeWidth="1.5" opacity="0.8" />
        <text x="350" y="127" textAnchor="middle" fontSize="28">🏅</text>

        {/* Title */}
        <text x="350" y="185" textAnchor="middle" fontFamily="Georgia, serif" fontSize="26" fill="white" fontWeight="bold">
          Certificate of Recognition
        </text>

        <text x="350" y="215" textAnchor="middle" fontFamily="Arial, sans-serif" fontSize="12" fill="white" opacity="0.5" letterSpacing="3">
          THIS IS TO CERTIFY THAT
        </text>

        {/* Donor Name */}
        <text x="350" y="258" textAnchor="middle" fontFamily="Georgia, serif" fontSize="32" fill="url(#gold)" fontStyle="italic">
          {donorName || "Generous Donor"}
        </text>
        <line x1="200" y1="268" x2="500" y2="268" stroke="url(#gold)" strokeWidth="0.8" opacity="0.4" />

        {/* Body */}
        <text x="350" y="298" textAnchor="middle" fontFamily="Arial, sans-serif" fontSize="12" fill="white" opacity="0.7">
          has generously donated
        </text>
        <text x="350" y="323" textAnchor="middle" fontFamily="Georgia, serif" fontSize="18" fill="url(#accent)">
          {quantity} of {foodType}
        </text>
        <text x="350" y="350" textAnchor="middle" fontFamily="Arial, sans-serif" fontSize="12" fill="white" opacity="0.7">
          contributing to the fight against food insecurity in our community.
        </text>

        {/* Date & ID */}
        <text x="350" y="395" textAnchor="middle" fontFamily="Arial, sans-serif" fontSize="11" fill="white" opacity="0.5">
          {formattedDate}
        </text>

        {/* Seal */}
        <circle cx="350" cy="435" r="16" fill="none" stroke="url(#accent)" strokeWidth="1" opacity="0.6" />
        <text x="350" y="440" textAnchor="middle" fontSize="16">🌱</text>

        {/* Cert ID */}
        <text x="350" y="468" textAnchor="middle" fontFamily="monospace" fontSize="8" fill="white" opacity="0.25">
          ID: {certificateId || "FF-XXXXXXXX"}
        </text>
      </svg>

      <div className="flex justify-center">
        <Button variant="primary" onClick={downloadCertificate}>
          ⬇ Download Certificate (SVG)
        </Button>
      </div>
    </motion.div>
  );
}
