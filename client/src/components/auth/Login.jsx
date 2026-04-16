import { useState } from "react";
import { Link } from "react-router-dom";
import api from "../../api/axios";
import Input from "../common/Input";
import Button from "../common/Button";

const Login = ({ setAuth }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);

      const res = await api.post("/auth/login", {
        email,
        password,
      });

      // Save token & role
      localStorage.setItem("token", res.data.token);
      localStorage.setItem("role", res.data.role);

      setAuth(res.data.role);

    } catch (err) {
      alert(err.response?.data?.message || "❌ Login failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50  px-4">
      
      <div className="max-w-md w-full bg-white/80 backdrop-blur-lg p-8 rounded-2xl shadow-xl border border-gray-100">
        
        {/* Title */}
        <h2 className="text-3xl font-bold text-center mb-2 text-indigo-700">
          Welcome to <span className="text-purple-600">ShopScore</span>
        </h2>

        <p className="text-center text-gray-500 mb-8">
          Sign in to your account
        </p>

        {/* Form */}
        <form onSubmit={handleLogin}>
          
          <Input
            type="email"
            placeholder="Email Address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <Input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <Button type="submit" className="mt-2" disabled={loading}>
            {loading ? "Signing In..." : "Sign In"}
          </Button>

          {/* Links */}
          <div className="mt-6 flex flex-col items-center gap-2">
            
            <Link
              to="/forgot-password"
              className="text-sm text-indigo-600 hover:text-indigo-800 font-semibold"
            >
              Forgot Password?
            </Link>

            <div>
              <span className="text-gray-500 text-sm">
                Don't have an account?{" "}
              </span>

              <Link
                to="/signup"
                className="text-sm text-indigo-600 hover:text-indigo-800 font-semibold underline"
              >
                Sign up
              </Link>
            </div>

          </div>
        </form>
      </div>
    </div>
  );
};

export default Login;