import { useState } from "react";
import { Link } from "react-router-dom";
import api from "../../api/axios";
import Input from "../common/Input";
import Button from "../common/Button";

const ForgotPassword = () => {
  const [email, setEmail] = useState("");
  const [newPassword, setNewPassword] = useState("");

  const handleReset = async (e) => {
    e.preventDefault();

    // ✅ Correct password validation
    const passRegex = /^(?=.*[A-Z])(?=.*[!@#$&*]).{8,16}$/;
    if (!passRegex.test(newPassword)) {
      return alert(
        "Password must be 8-16 chars, include at least 1 uppercase and 1 special character."
      );
    }

    try {
      await api.put("/auth/forgot-password", {
        email,
        newPassword,
      });

      alert("✅ Password reset successfully! You can now log in.");

      // Clear fields
      setEmail("");
      setNewPassword("");

    } catch (err) {
      alert(err.response?.data?.message || "❌ Failed to reset password");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50  px-4">
      
      <div className="max-w-md w-full bg-white/80 backdrop-blur-lg p-8 rounded-2xl shadow-xl border border-gray-100">
        
        {/* Title */}
        <h2 className="text-3xl font-bold text-center mb-2 text-indigo-700">
          Reset Password
        </h2>

        <p className="text-center text-gray-500 mb-8">
          Enter your registered email and a new password
        </p>

        {/* Form */}
        <form onSubmit={handleReset}>
          <Input
            type="email"
            placeholder="Registered Email Address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <Input
            type="password"
            placeholder="New Password (8-16 chars, 1 Upper, 1 Special)"
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
            required
          />

          <Button type="submit" className="mt-2">
            Reset Password
          </Button>

          {/* Back to login */}
          <div className="mt-6 text-center">
            <Link
              to="/login"
              className="text-gray-500 hover:text-indigo-600 transition"
            >
              ← Back to Login
            </Link>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ForgotPassword;