import React from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

const PremiumPage = () => {
  const navigate = useNavigate();

  const handleUpgrade = async () => {
    try {
      const token = localStorage.getItem("token");

      const res = await fetch("http://localhost:5000/api/user/upgrade", {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await res.json();

      if (res.ok) {
        localStorage.setItem("user", JSON.stringify(data.user));
        localStorage.setItem("isPremium", data.user.isPremium);
        alert("🎉 You are now a Premium user!");
        navigate("/dashboard");
      } else {
        alert(data.message || "Upgrade failed");
      }
    } catch (error) {
      console.error("Error upgrading:", error);
      alert("Something went wrong. Please try again later.");
    }
  };

  return (
    <div
      className="d-flex justify-content-center align-items-center vh-100 text-center"
      style={{
        background:
          "linear-gradient(135deg, #f8e473 0%, #ffb300 35%, #ff7b00 100%)",
      }}
    >
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="card border-0 shadow-lg p-5"
        style={{
          maxWidth: "480px",
          borderRadius: "20px",
          background: "rgba(255, 255, 255, 0.95)",
          backdropFilter: "blur(10px)",
        }}
      >
        <div className="mb-4">
          <i
            className="bi bi-gem"
            style={{
              fontSize: "4rem",
              color: "#FFC107",
              textShadow: "0 0 15px rgba(255, 193, 7, 0.6)",
            }}
          ></i>
        </div>

        <h2 className="fw-bold text-dark mb-3">Upgrade to Premium</h2>
        <p className="text-muted mb-4">
          Unlock <strong>exclusive features</strong> like editing and deleting
          expenses — plus a more seamless experience. ✨
        </p>

        <motion.button
          whileHover={{ scale: 1.07 }}
          whileTap={{ scale: 0.95 }}
          onClick={handleUpgrade}
          className="btn btn-warning btn-lg px-5 fw-semibold shadow-sm"
          style={{
            borderRadius: "50px",
            boxShadow: "0 4px 15px rgba(255, 193, 7, 0.5)",
            background: "linear-gradient(90deg, #FFD700, #FFB300)",
            border: "none",
          }}
        >
          Upgrade Now
        </motion.button>

        <div className="mt-4">
          <button
            className="btn btn-outline-secondary px-4"
            style={{
              borderRadius: "50px",
            }}
            onClick={() => navigate("/dashboard")}
          >
            Back to Dashboard
          </button>
        </div>
      </motion.div>
    </div>
  );
};

export default PremiumPage;
