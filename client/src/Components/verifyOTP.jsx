import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const VerifyOTP = () => {
  const [otp, setOtp] = useState("");
  const [msg, setMsg] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const email = localStorage.getItem("email");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMsg("");
    try {
      const res = await axios.post("http://localhost:5000/api/user/verify-otp", {
        email,
        otp,
      });
      setMsg(res.data.message);
      navigate("/dashboard");
    } catch (err) {
      setMsg(err.response?.data?.message || "Invalid OTP");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="d-flex justify-content-center align-items-center vh-100 vw-100"
      style={{
        background: "linear-gradient(135deg, #74ABE2, #5563DE)",
        backdropFilter: "blur(6px)",
      }}
    >
      <div
        className="card shadow-lg p-4 border-0 text-center"
        style={{
          width: "100%",
          maxWidth: "400px",
          borderRadius: "20px",
          background: "rgba(255, 255, 255, 0.15)",
          boxShadow: "0 8px 32px 0 rgba(31, 38, 135, 0.37)",
          backdropFilter: "blur(10px)",
          WebkitBackdropFilter: "blur(10px)",
          border: "1px solid rgba(255, 255, 255, 0.18)",
          color: "#fff",
        }}
      >
        <h3 className="mb-4 fw-bold text-light">Verify OTP</h3>
        <p className="text-light-50 mb-4">
          Enter the 6-digit code sent to your email:
          <br />
          <strong>{email}</strong>
        </p>
        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <input
              type="text"
              className="form-control text-center py-2 fs-5"
              style={{
                borderRadius: "12px",
                border: "1px solid rgba(255,255,255,0.5)",
                backgroundColor: "rgba(255, 255, 255, 0.25)",
                color: "#fff",
              }}
              placeholder="Enter OTP"
              value={otp}
              onChange={(e) => setOtp(e.target.value)}
              required
              maxLength={6}
            />
          </div>
          <button
            className="btn btn-light w-100 fw-bold py-2"
            type="submit"
            disabled={loading}
            style={{
              borderRadius: "12px",
              background: "linear-gradient(135deg, #ffffff, #e0e0e0)",
              color: "#333",
              transition: "all 0.3s ease",
            }}
          >
            {loading ? "Verifying..." : "Verify OTP"}
          </button>
        </form>

        {msg && (
          <p
            className={`mt-3 ${
              msg.toLowerCase().includes("invalid") ? "text-danger" : "text-success"
            } fw-semibold`}
          >
            {msg}
          </p>
        )}

        <div className="mt-4">
          <button
            className="btn btn-outline-light btn-sm"
            onClick={() => navigate("/resend-otp")}
          >
            Resend OTP
          </button>
        </div>
      </div>
    </div>
  );
};

export default VerifyOTP;
