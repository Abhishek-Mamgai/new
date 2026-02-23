// pages/_app.js
import "../styles/globals.css";
import { AuthProvider } from "../context/AuthContext";
import { AnimatePresence } from "framer-motion";

export default function App({ Component, pageProps, router }) {
  return (
    <AuthProvider>
      <AnimatePresence mode="wait">
        <Component key={router.route} {...pageProps} />
      </AnimatePresence>
    </AuthProvider>
  );
}
