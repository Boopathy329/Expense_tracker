import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import axios from "axios";
import { ToastContainer, toast } from "react-toastify";
import { motion } from "framer-motion";
import "react-toastify/dist/ReactToastify.css";
import "bootstrap/dist/css/bootstrap.min.css";

const Register = () => {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    number: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await axios.post(
        "http://localhost:5000/api/user/create",
        form
      );

      toast.success(response.data.message || "User created successfully!", {
        position: "top-center",
        autoClose: 2500,
      });

      localStorage.setItem("email", form.email);
      setForm({ name: "", email: "", password: "", number: "" });

      setTimeout(() => navigate("/verify"), 2500);
    } catch (error) {
      toast.error(error.response?.data?.message || "Something went wrong!", {
        position: "top-center",
        autoClose: 3000,
      });
    }
  };

  return (
    <div
      className="d-flex justify-content-center align-items-center vh-100"
      style={{
        background:
          "linear-gradient(135deg, #b94be4ff 0%, #ba25ecff 30%, #97c9d0ff 100%)",
      }}
    >
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="shadow-lg p-5 rounded-4 bg-white w-100"
        style={{
          maxWidth: "420px",
          border: "1px solid rgba(255,255,255,0.3)",
          boxShadow: "0 8px 25px rgba(0, 0, 0, 0.1)",
        }}
      >
        <h3 className="text-center mb-4 fw-bold text-primary">
          Create Your Account
        </h3>

        <form onSubmit={handleSubmit}>
          {/* Full Name */}
          <div className="mb-3">
            <label className="form-label fw-semibold">Full Name</label>
            <input
              type="text"
              className="form-control form-control-lg"
              placeholder="Enter your full name"
              name="name"
              value={form.name}
              onChange={handleChange}
              required
            />
          </div>

          {/* Email */}
          <div className="mb-3">
            <label className="form-label fw-semibold">Email</label>
            <input
              type="email"
              className="form-control form-control-lg"
              placeholder="Enter your email"
              name="email"
              value={form.email}
              onChange={handleChange}
              required
            />
          </div>

          {/* Password */}
          <div className="mb-3">
            <label className="form-label fw-semibold">Password</label>
            <div className="input-group">
              <input
                type={showPassword ? "text" : "password"}
                className="form-control form-control-lg"
                placeholder="Enter your password"
                name="password"
                value={form.password}
                onChange={handleChange}
                required
              />
              <button
                type="button"
                className="btn btn-outline-secondary"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? <FaEyeSlash /> : <FaEye />}
              </button>
            </div>
          </div>

          {/* Phone */}
          <div className="mb-4">
            <label className="form-label fw-semibold">Phone Number</label>
            <input
              type="tel"
              className="form-control form-control-lg"
              placeholder="Enter your phone number"
              name="number"
              value={form.number}
              onChange={handleChange}
              required
            />
          </div>

          {/* Submit Button */}
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            type="submit"
            className="btn btn-primary w-100 py-2 fw-semibold"
            style={{
              borderRadius: "50px",
              background:
                "linear-gradient(90deg, #6f42c1, #b94be4, #9b59b6)",
              border: "none",
              boxShadow: "0 4px 15px rgba(185, 75, 228, 0.4)",
            }}
          >
            Register
          </motion.button>

          <p className="text-center mt-3 mb-0 text-muted">
            Already have an account?{" "}
            <Link to="/" className="fw-semibold text-decoration-none text-primary">
              Login
            </Link>
          </p>
        </form>

        <ToastContainer />
      </motion.div>
    </div>
  );
};

export default Register;
