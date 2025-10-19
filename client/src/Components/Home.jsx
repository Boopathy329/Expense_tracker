import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import axios from "axios";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const Home = () => {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [form, setForm] = useState({ email: "", password: "" });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setLoading(true);
      const response = await axios.post(
        "http://localhost:5000/api/user/login",
        form
      );
      localStorage.setItem("token", response.data.token);
      localStorage.setItem("user", JSON.stringify(response.data.user));

      toast.success("Login successful!", { autoClose: 2000 });
      navigate("/dashboard");
    } catch (error) {
      toast.error(error.response?.data?.message || "Login failed!", {
        autoClose: 2000,
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="d-flex justify-content-center align-items-center vh-100"
      style={{
        background:
          "linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)",
        backgroundAttachment: "fixed",
      }}
    >
      <div
        className="shadow-lg p-5 rounded-4 w-100"
        style={{
          maxWidth: "420px",
          background: "rgba(255, 255, 255, 0.95)",
          backdropFilter: "blur(8px)",
          border: "1px solid rgba(255,255,255,0.3)",
        }}
      >
        <h3 className="text-center mb-4 fw-bold text-primary">
          Login Form
        </h3>

        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label className="form-label fw-semibold">Email</label>
            <input
              type="email"
              className="form-control form-control-lg shadow-sm"
              name="email"
              value={form.email}
              onChange={handleChange}
              placeholder="Enter your email"
              required
            />
          </div>

          <div className="mb-3">
            <label className="form-label fw-semibold">Password</label>
            <div className="input-group shadow-sm">
              <input
                type={showPassword ? "text" : "password"}
                className="form-control form-control-lg"
                name="password"
                value={form.password}
                onChange={handleChange}
                placeholder="Enter your password"
                required
              />
              <button
                type="button"
                className="btn btn-outline-secondary"
                onClick={() => setShowPassword(!showPassword)}
                tabIndex="-1"
              >
                {showPassword ? <FaEyeSlash /> : <FaEye />}
              </button>
            </div>
          </div>

          <button
            type="submit"
            className="btn btn-primary w-100 btn-lg mt-2 shadow-sm"
            disabled={loading}
          >
            {loading ? "Logging in..." : "Login"}
          </button>

          <div className="text-center mt-3">
            <Link
              to="/forgot"
              className="text-danger fw-semibold"
              style={{ textDecoration: "none" }}
            >
              Forgot Password?
            </Link>
          </div>

          <hr className="my-4" />

          <p className="text-center mb-0">
            Don’t have an account?{" "}
            <Link to="/register" className="text-primary fw-semibold">
              Register
            </Link>
          </p>
        </form>

        <ToastContainer position="top-center" />
      </div>
    </div>
  );
};

export default Home;
