"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { signup } from "../../services/authService";
import Link from "next/link";

export default function SignupForm() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [error, setError] = useState("");
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (password !== confirm) return setError("Passwords do not match");

    try {
      await signup(name, email, phone, password);
      router.replace("/login");
    } catch (err: any) {
      setError(err.message);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white p-8 rounded shadow-md w-full max-w-md">
      <h2 className="text-2xl mb-4">Sign up</h2>
      {error && <p className="text-red-600 mb-2">{error}</p>}

      <input className="w-full border p-2 mb-2 rounded" placeholder="Name"
        value={name} onChange={(e) => setName(e.target.value)} required />
      <input className="w-full border p-2 mb-2 rounded" placeholder="Email" type="email"
        value={email} onChange={(e) => setEmail(e.target.value)} required />
      <input className="w-full border p-2 mb-2 rounded" placeholder="Phone"
        value={phone} onChange={(e) => setPhone(e.target.value)} required />
      <input className="w-full border p-2 mb-2 rounded" placeholder="Password" type="password"
        value={password} onChange={(e) => setPassword(e.target.value)} required />
      <input className="w-full border p-2 mb-4 rounded" placeholder="Confirm Password" type="password"
        value={confirm} onChange={(e) => setConfirm(e.target.value)} required />

      <button className="w-full bg-blue-600 text-white py-2 rounded">Create account</button>
      
      {/* 👇 New section */}
      <p className="text-center text-sm text-gray-600 mt-4">
        Already have an account?{" "}
        <Link href="/login" className="text-blue-600 hover:underline">
          Login
        </Link>
      </p>
    </form>
  );
}
