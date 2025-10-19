import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

const Forgot = () => {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setMessage("");

    if (!email.trim()) {
      setError("Please enter your email address");
      return;
    }

    try {
      setLoading(true);
      const res = await axios.post(
        "http://localhost:5000/api/user/forgot-password",
        { email }
      );

      setMessage(res.data.message || "OTP sent successfully!");
      setTimeout(() => {
        navigate("/reset", { state: { email } });
      }, 1500); // small delay so user sees success message
    } catch (err) {
      setError(err.response?.data?.message || "Something went wrong. Try again!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="d-flex justify-content-center align-items-center vh-100"
      style={{
        background:
          "radial-gradient(circle at center, #97c9d0ff, #b94be4ff, #ba25ecff)",
      }}
    >
      <div
        className="bg-white p-5 rounded-4 shadow"
        style={{
          width: "380px",
          maxWidth: "90%",
        }}
      >
        <h4 className="text-center mb-4 text-primary fw-bold">
          Forgot Password
        </h4>

        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label className="form-label fw-semibold">Email address</label>
            <input
              type="email"
              placeholder="Enter your email"
              className="form-control shadow-sm"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <button
            type="submit"
            className="btn btn-primary w-100 fw-semibold shadow-sm"
            disabled={loading}
          >
            {loading ? "Sending..." : "Send Reset Link"}
          </button>
        </form>

        {message && (
          <div className="alert alert-success text-center mt-3" role="alert">
            {message}
          </div>
        )}
        {error && (
          <div className="alert alert-danger text-center mt-3" role="alert">
            {error}
          </div>
        )}
      </div>
    </div>
  );
};

export default Forgot;
