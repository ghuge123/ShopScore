import { useState } from "react";
import { Link } from "react-router-dom";
import api from "../../api/axios";
import Input from "../common/Input";
import Select from "../common/Select";
import Button from "../common/Button";

const Signup = ({ setAuth }) => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    address: "",
    role: "user",
  });

  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    // ✅ Correct validations (as per requirement)
    if (form.name.length < 20 || form.name.length > 60) {
      return alert("Name must be between 20 and 60 characters.");
    }

    if (form.address.length > 400) {
      return alert("Address must be under 400 characters.");
    }

    const passRegex = /^(?=.*[A-Z])(?=.*[!@#$&*]).{8,16}$/;
    if (!passRegex.test(form.password)) {
      return alert(
        "Password must be 8-16 chars, include at least 1 uppercase and 1 special character."
      );
    }

    try {
      setLoading(true);

      // 1️⃣ Register
      await api.post("/auth/signup", form);

      // 2️⃣ Auto Login
      const res = await api.post("/auth/login", {
        email: form.email,
        password: form.password,
      });

      localStorage.setItem("token", res.data.token);
      localStorage.setItem("role", res.data.role);

      setAuth(res.data.role);

    } catch (err) {
      alert(err.response?.data?.message || "❌ Error registering");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50  px-4 py-10">
      
      <div className="max-w-md w-full bg-white/80 backdrop-blur-lg p-8 rounded-2xl shadow-xl border border-gray-100">
        
        <h2 className="text-3xl font-bold text-center mb-2 text-indigo-700">
          Join <span className="text-purple-600">ShopScore</span>
        </h2>

        <p className="text-center text-gray-500 mb-6">
          Create your account
        </p>

        <form onSubmit={handleSubmit}>
          
          <Input
            placeholder="Full Name (20-60 chars)"
            value={form.name}
            onChange={(e) =>
              setForm({ ...form, name: e.target.value })
            }
            required
            minLength={20}
            maxLength={60}
          />

          <Input
            type="email"
            placeholder="Email Address"
            value={form.email}
            onChange={(e) =>
              setForm({ ...form, email: e.target.value })
            }
            required
          />

          <Input
            type="password"
            placeholder="Password (8-16, 1 Upper, 1 Special)"
            value={form.password}
            onChange={(e) =>
              setForm({ ...form, password: e.target.value })
            }
            required
          />

          <Input
            placeholder="Address (Max 400 chars)"
            value={form.address}
            onChange={(e) =>
              setForm({ ...form, address: e.target.value })
            }
            required
            maxLength={400}
          />

          {/* Role Selection */}
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Account Type
          </label>

          <Select
            value={form.role}
            onChange={(e) =>
              setForm({ ...form, role: e.target.value })
            }
            options={[
              { label: "Normal User", value: "user" },
              { label: "Store Owner", value: "store_owner" },
            ]}
          />

          <Button type="submit" className="mt-4" disabled={loading}>
            {loading ? "Registering..." : "Register & Login"}
          </Button>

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

export default Signup;