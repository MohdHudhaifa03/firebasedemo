"use client";
import Link from "next/link";
import { logout } from "../services/authService";

export default function Sidebar() {
  return (
    <aside className="w-64 bg-white shadow-lg p-6 flex flex-col">
      <h2 className="text-2xl font-bold text-blue-600 mb-8">MyApp</h2>
      <nav className="flex flex-col space-y-4 text-gray-700">
        <Link href="/dashboard" className="hover:text-blue-600">
          📊 Dashboard
        </Link>
        <Link href="/profile" className="hover:text-blue-600">
          👤 Profile
        </Link>
        <Link href="/settings" className="hover:text-blue-600">
          ⚙️ Settings
        </Link>
        <button
          onClick={logout}
          className="text-left hover:text-red-600 mt-auto"
        >
          🚪 Logout
        </button>
      </nav>
    </aside>
  );
}
