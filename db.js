// services/db.js
import {
  collection,
  doc,
  setDoc,
  getDoc,
  getDocs,
  addDoc,
  updateDoc,
  query,
  where,
  orderBy,
  serverTimestamp,
  onSnapshot,
} from "firebase/firestore";
import { db } from "../firebaseConfig";

// ─── Users ────────────────────────────────────────────────────────────────────

export async function createUserProfile(uid, data) {
  await setDoc(doc(db, "users", uid), {
    ...data,
    createdAt: serverTimestamp(),
  });
}

export async function getUserProfile(uid) {
  const snap = await getDoc(doc(db, "users", uid));
  return snap.exists() ? { id: snap.id, ...snap.data() } : null;
}

// ─── Announcements ────────────────────────────────────────────────────────────

export async function createAnnouncement(data) {
  return await addDoc(collection(db, "announcements"), {
    ...data,
    status: "open",
    createdAt: serverTimestamp(),
  });
}

export async function getAnnouncements() {
  const q = query(collection(db, "announcements"), orderBy("createdAt", "desc"));
  const snap = await getDocs(q);
  return snap.docs.map((d) => ({ id: d.id, ...d.data() }));
}

export function subscribeToAnnouncements(callback) {
  const q = query(collection(db, "announcements"), orderBy("createdAt", "desc"));
  return onSnapshot(q, (snap) => {
    callback(snap.docs.map((d) => ({ id: d.id, ...d.data() })));
  });
}

export async function updateAnnouncementStatus(id, status, extra = {}) {
  await updateDoc(doc(db, "announcements", id), {
    status,
    ...extra,
    updatedAt: serverTimestamp(),
  });
}

// ─── Volunteers ───────────────────────────────────────────────────────────────

export async function getVolunteers() {
  const q = query(collection(db, "users"), where("role", "==", "volunteer"));
  const snap = await getDocs(q);
  return snap.docs.map((d) => ({ id: d.id, ...d.data() }));
}

// ─── Certificates ─────────────────────────────────────────────────────────────

export async function issueCertificate(data) {
  return await addDoc(collection(db, "certificates"), {
    ...data,
    date: serverTimestamp(),
  });
}

export async function getCertificates(uid) {
  const q = query(collection(db, "certificates"), where("issuedTo", "==", uid));
  const snap = await getDocs(q);
  return snap.docs.map((d) => ({ id: d.id, ...d.data() }));
}
