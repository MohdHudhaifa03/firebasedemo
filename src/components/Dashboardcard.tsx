"use client";
import Layout from "../components/layout";
import { useAuth } from "../context/Authcontext";

export default function DashboardCard() {
  const { user } = useAuth();

  return (
    <div className="min-h-screen bg-gray-50  flex">
    <Layout>
      {/* Profile Section */}
      <div className="mb-8 bg-white p-6 rounded-xl shadow">
        <h2 className="text-lg font-semibold text-gray-800 mb-4">
          Your Profile
        </h2>
        {user ? (
          <div className="space-y-2">
            <p>
              <span className="font-medium">Name:</span>{" "}
              {user.displayName || "No display name set"}
            </p>
            <p>
              <span className="font-medium">Email:</span> {user.email}
            </p>
            {/* Add other fields if available */}
            {user.photoURL && (
              <img
                src={user.photoURL}
                alt="Profile"
                className="w-20 h-20 rounded-full mt-3"
              />
            )}
          </div>
        ) : (
          <p className="text-gray-600">No profile details available.</p>
        )}
      </div>

      {/* Stats Section */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-blue-50 p-6 rounded-xl shadow text-center">
          <h2 className="text-xl font-semibold text-blue-700">12</h2>
          <p className="text-gray-600">Projects</p>
        </div>
        <div className="bg-green-50 p-6 rounded-xl shadow text-center">
          <h2 className="text-xl font-semibold text-green-700">34</h2>
          <p className="text-gray-600">Tasks</p>
        </div>
        <div className="bg-purple-50 p-6 rounded-xl shadow text-center">
          <h2 className="text-xl font-semibold text-purple-700">5</h2>
          <p className="text-gray-600">Messages</p>
        </div>
      </div>

      {/* Recent Activity */}
      <div>
        <h2 className="text-lg font-semibold text-gray-800 mb-4">
          Recent Activity
        </h2>
        <ul className="space-y-3">
          <li className="p-4 bg-gray-50 rounded-lg shadow-sm border">
            ✅ Completed task{" "}
            <span className="font-medium">“Update profile page”</span>
          </li>
          <li className="p-4 bg-gray-50 rounded-lg shadow-sm border">
            📩 New message from <span className="font-medium">John Doe</span>
          </li>
          <li className="p-4 bg-gray-50 rounded-lg shadow-sm border">
            🚀 Started project{" "}
            <span className="font-medium">“Next.js Dashboard”</span>
          </li>
        </ul>
      </div>
    </Layout>
    </div>
  );
}
