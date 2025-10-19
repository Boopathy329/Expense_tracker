import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { ToastContainer, toast } from "react-toastify";
import Navbar from "./Navbar";
import Expenses from "./ExpensesForm";

const Dashboard = () => {
  const navigate = useNavigate();
  const [message, setMessage] = useState("");

  useEffect(() => {
    const fetchDashboard = async () => {
      const token = localStorage.getItem("token");
      if (!token) return navigate("/");

      try {
        const response = await axios.get(
          "http://localhost:5000/api/user/profile",
          {
            headers: { Authorization: `Bearer ${token}` },
          }
        );
        setMessage(response.data.message);
      } catch (err) {
        toast.error("Unauthorized! Redirecting to login.");
        navigate("/");
      }
    };

    fetchDashboard();
  }, [navigate]);

  return (
    <div>
      <Navbar />

      <div className="d-flex flex-column justify-content-center align-items-center vh-100">
        <p>Welcome, {JSON.parse(localStorage.getItem("user"))?.fullName}</p>
        <Expenses />
      </div>

      <ToastContainer />
    </div>
  );
};

export default Dashboard;
