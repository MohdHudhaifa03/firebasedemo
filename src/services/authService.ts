import { auth, db } from "../lib/firebase";
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  updateProfile,
  deleteUser,
} from "firebase/auth";
import { doc, setDoc, getDoc, updateDoc, deleteDoc } from "firebase/firestore";

// Signup
export async function signup(name: string, email: string, phone: string, password: string) {
  const cred = await createUserWithEmailAndPassword(auth, email, password);
  if (auth.currentUser) {
    await updateProfile(auth.currentUser, { displayName: name });
  }
  await setDoc(doc(db, "users", cred.user.uid), {
    uid: cred.user.uid,
    name,
    email,
    phone,
    createdAt: new Date().toISOString(),
  });
  return cred;
}

// Login
export async function login(email: string, password: string) {
  return await signInWithEmailAndPassword(auth, email, password);
}

// Logout
export async function logout() {
  return await signOut(auth);
}

// Get Profile
export async function getProfile(uid: string) {
  const snap = await getDoc(doc(db, "users", uid));
  return snap.exists() ? snap.data() : null;
}

// Update Profile
export async function updateProfileData(uid: string, name: string, phone: string) {
  return await updateDoc(doc(db, "users", uid), { name, phone });
}

// Delete Account
export async function deleteAccount(uid: string) {
  await deleteDoc(doc(db, "users", uid));
  if (auth.currentUser) {
    await deleteUser(auth.currentUser);
  }
}
