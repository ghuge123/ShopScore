import { useState } from "react";
import api from "../api/axios";
import Input from "../components/common/Input";
import Button from "../components/common/Button";

const UpdatePassword = () => {
  const [newPassword, setNewPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const token = localStorage.getItem("token");

  const handleUpdate = async (e) => {
    e.preventDefault();

    const passRegex = /^(?=.*[A-Z])(?=.*[!@#$&*]).{8,16}$/;

    if (!passRegex.test(newPassword)) {
      return alert(
        "Password must be 8-16 chars, include at least 1 uppercase and 1 special character."
      );
    }

    try {
      setLoading(true);

      await api.put(
        "/users/password",
        { newPassword },
        {
          headers: {
            Authorization: token, // or `Bearer ${token}`
          },
        }
      );

      alert("✅ Password updated successfully!");
      setNewPassword("");

    } catch (err) {
      alert(err.response?.data?.message || "❌ Failed to update password");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white/80 backdrop-blur-lg p-6 rounded-xl shadow-md border border-gray-100 mb-8">
      
      <h3 className="text-lg font-bold mb-4 text-gray-800">
        🔐 Security Settings
      </h3>

      <form onSubmit={handleUpdate} className="flex flex-col md:flex-row gap-4 items-start">
        
        <div className="flex-1 w-full">
          <Input
            type="password"
            placeholder="New Password (8-16 chars, 1 Upper, 1 Special)"
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
            required
          />
        </div>

        <div className="w-full md:w-48">
          <Button type="submit" disabled={loading}>
            {loading ? "Updating..." : "Update Password"}
          </Button>
        </div>

      </form>
    </div>
  );
};

export default UpdatePassword;