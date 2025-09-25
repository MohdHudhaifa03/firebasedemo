"use client";
import { logout } from "../services/authService";

interface HeaderProps {
  displayName: string | null;
  email: string | null | undefined;
}

export default function Header({ displayName, email }: HeaderProps) {
  return (
    <header className="bg-white shadow p-4 flex items-center justify-between">
      <h1 className="text-xl font-semibold text-gray-800">
        Welcome back, - - {displayName}
      </h1>
      <div className="flex items-center space-x-4">
        <span className="text-gray-600">- - -{email} </span>
        <button
          onClick={logout}
          className="py-1 px-3 bg-red-500 text-white rounded-lg hover:bg-red-600 transition"
        >
          Sign out
        </button>
      </div>
    </header>
  );
}
