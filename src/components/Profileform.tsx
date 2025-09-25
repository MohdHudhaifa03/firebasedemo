"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "../context/Authcontext";
import { getProfile, updateProfileData, deleteAccount } from "../services/authService";

export default function ProfileForm() {
  const { user, loading } = useAuth();
  const router = useRouter();
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");

  useEffect(() => {
    if (!loading && !user) router.replace("/login");
    const fetch = async () => {
      if (user) {
        const data: any = await getProfile(user.uid);
        if (data) {
          setName(data.name || "");
          setPhone(data.phone || "");
        }
      }
    };
    fetch();
  }, [user, loading, router]);

  const save = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;
    await updateProfileData(user.uid, name, phone);
    setMessage("Profile updated!");
  };

  const removeAccount = async () => {
    if (!user) return;
    try {
      await deleteAccount(user.uid);
      router.replace("/signup");
    } catch (err: any) {
      setMessage("Error deleting account: " + err.message);
    }
  };

  if (loading) return <div className="p-8">Loading...</div>;

  return (
    <div className="max-w-md mx-auto bg-white p-6 rounded shadow">
      <h2 className="text-xl mb-4">Profile</h2>
      {message && <p className="text-green-600">{message}</p>}
      <form onSubmit={save}>
        <input className="w-full border p-2 mb-2 rounded" value={name} onChange={(e) => setName(e.target.value)} placeholder="Name" />
        <input className="w-full border p-2 mb-4 rounded" value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="Phone" />
        <button className="w-full bg-blue-600 text-white py-2 rounded">Save</button>
      </form>
      <hr className="my-4" />
      <button onClick={removeAccount} className="w-full border py-2 rounded text-red-600">Delete account</button>
    </div>
  );
}
