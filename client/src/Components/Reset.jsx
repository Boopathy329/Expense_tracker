import React, { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import axios from "axios";
import { Eye, EyeOff } from "lucide-react";

const Reset = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const email = location.state?.email || "";

  const [newPassword, setNewPassword] = useState("");
  const [CPassword, setCpassword] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showCPassword, setShowCPassword] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");
    setError("");

    if (!newPassword || !CPassword) return setError("Please enter both fields");
    if (newPassword !== CPassword) return setError("Passwords do not match");

    try {
      const res = await axios.post("http://localhost:5000/api/user/reset-password", { email, newPassword });
      setMessage(res.data.message);
      setTimeout(() => navigate("/"), 2000);
    } catch (err) {
      setError(err.response?.data?.message || "Something went wrong");
    }
  };

  return (
    <div className="d-flex justify-content-center align-items-center vh-100 bg-light">
      <div className="bg-white p-5 rounded-4 shadow" style={{ width: "400px" }}>
        <h2 className="text-center mb-4 text-primary fw-bold">Reset Password</h2>
        <form onSubmit={handleSubmit}>
          <div className="mb-3 position-relative">
            <input
              type={showPassword ? "text" : "password"}
              placeholder="New Password"
              className="form-control"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              required
            />
            <button
              type="button"
              className="btn btn-outline-secondary position-absolute end-0 top-0 mt-1 me-1"
              style={{ height: "2.5rem" }}
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
            </button>
          </div>
          <div className="mb-3 position-relative">
            <input
              type={showCPassword ? "text" : "password"}
              placeholder="Confirm Password"
              className="form-control"
              value={CPassword}
              onChange={(e) => setCpassword(e.target.value)}
              required
            />
            <button
              type="button"
              className="btn btn-outline-secondary position-absolute end-0 top-0 mt-1 me-1"
              style={{ height: "2.5rem" }}
              onClick={() => setShowCPassword(!showCPassword)}
            >
              {showCPassword ? <EyeOff size={16} /> : <Eye size={16} />}
            </button>
          </div>
          <button type="submit" className="btn btn-primary w-100 mb-3">
            Reset
          </button>
        </form>

        {message && <div className="alert alert-success text-center">{message}</div>}
        {error && <div className="alert alert-danger text-center">{error}</div>}
      </div>
    </div>
  );
};

export default Reset;
