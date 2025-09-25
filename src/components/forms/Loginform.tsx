"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { login } from "../../services/authService";
import Link from "next/link";

export default function LoginForm() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await login(email, password);
      router.replace("/dashboard");
    } catch (err: any) {
      setError(err.message);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white p-8 rounded shadow-md w-full max-w-md">
      <h2 className="text-2xl mb-4">Login</h2>
      {error && <p className="text-red-600 mb-2">{error}</p>}

      <input className="w-full border p-2 mb-2 rounded" placeholder="Email" type="email"
        value={email} onChange={(e) => setEmail(e.target.value)} required />
      <input className="w-full border p-2 mb-4 rounded" placeholder="Password" type="password"
        value={password} onChange={(e) => setPassword(e.target.value)} required />

      <button className="w-full bg-blue-600 text-white py-2 rounded">Log in</button>
        {/* 👇 New section */}
      <p className="text-center text-sm text-gray-600 mt-4">
        Don&apos;t have an account?{" "}
        <Link href="/signup" className="text-blue-600 hover:underline">
          Sign up
        </Link>
      </p>
    </form>
  );
}
