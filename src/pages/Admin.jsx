import React, { useEffect, useState } from "react";
import {
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
  sendPasswordResetEmail,
} from "firebase/auth";
import { auth } from "../firebase";
import AdminMain from "../components/admin/AdminMain.jsx";

const ADMIN_UID = "wP9UJX6WZRYCf9tHJZsCO3OPdAV2";

const Admin = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [isAdmin, setIsAdmin] = useState(false);
  const [resetMsg, setResetMsg] = useState("");
  const [resetLoading, setResetLoading] = useState(false);

  // 🔁 Check already logged-in user
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      if (user) {
        if (user.uid === ADMIN_UID) {
          setIsAdmin(true);
        } else {
          await signOut(auth);
          setIsAdmin(false);
        }
      }
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  // 🔐 Login handler
  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");
    setResetMsg("");
    setLoading(true);

    try {
      const res = await signInWithEmailAndPassword(auth, email, password);

      if (res.user.uid === ADMIN_UID) {
        setIsAdmin(true);
      } else {
        await signOut(auth);
        setError("Access denied. You are not an admin.");
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  // 🔁 Forgot password handler
  const handleForgotPassword = async () => {
    if (!email) {
      setError("Please enter your email to reset password.");
      return;
    }

    setError("");
    setResetMsg("");
    setResetLoading(true);

    try {
      await sendPasswordResetEmail(auth, email);
      setResetMsg("Password reset email sent. Check your inbox.");
    } catch (err) {
      setError(err.message);
    } finally {
      setResetLoading(false);
    }
  };

  // ⏳ Initial auth check loader
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-gray-500">Checking authentication...</p>
      </div>
    );
  }

  // ✅ Admin authenticated
  if (isAdmin) {
    return <AdminMain />;
  }

  // 🔐 Login UI
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
      <form
        onSubmit={handleLogin}
        className="bg-white p-8 rounded-2xl shadow-md w-full max-w-md"
      >
        <h2 className="text-2xl font-semibold mb-6 text-center">
          Admin Login
        </h2>

        {error && (
          <p className="text-red-500 text-sm mb-3">{error}</p>
        )}

        {resetMsg && (
          <p className="text-green-600 text-sm mb-3">{resetMsg}</p>
        )}

        <div className="mb-4">
          <label className="text-sm text-gray-600">Email</label>
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full border rounded-lg px-4 py-2 mt-1 focus:outline-none focus:ring-2 focus:ring-black"
          />
        </div>

        <div className="mb-3">
          <label className="text-sm text-gray-600">Password</label>
          <input
            type="password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full border rounded-lg px-4 py-2 mt-1 focus:outline-none focus:ring-2 focus:ring-black"
          />
        </div>

        <div className="text-right mb-5">
          <button
            type="button"
            onClick={handleForgotPassword}
            disabled={resetLoading}
            className="text-sm text-[#443622] hover:underline"
          >
            {resetLoading ? "Sending..." : "Forgot password?"}
          </button>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-[#443622] text-white py-2 rounded-lg hover:opacity-90 transition"
        >
          {loading ? "Logging in..." : "Login"}
        </button>
      </form>
    </div>
  );
};

export default Admin;
