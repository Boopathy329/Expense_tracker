import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { FaUserCircle } from "react-icons/fa";

const Navbar = () => {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user"));
  const isLoggedIn = !!localStorage.getItem("token");

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/");
  };

  return (
    <nav
      className="navbar navbar-expand-lg navbar-dark shadow-sm"
      style={{
        background: "linear-gradient(90deg, #0061ff, #60efff)",
      }}
    >
      <div className="container">
        {/* Brand */}
        <Link className="navbar-brand fw-bold fs-4" to="/">
          💰 Expense Tracker
        </Link>

        {/* Toggler */}
        <button
          className="navbar-toggler border-0"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
          aria-controls="navbarNav"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* Links */}
        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav me-auto mb-2 mb-lg-0">
            <li className="nav-item">
              <Link className="nav-link text-light fw-semibold" to="/">
                Home
              </Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link text-light fw-semibold" to="/about">
                About
              </Link>
            </li>

            {isLoggedIn && (
              <li className="nav-item">
                <Link className="nav-link text-light fw-semibold" to="/dashboard">
                  Dashboard
                </Link>
              </li>
            )}
          </ul>

          {/* Right Side - User & Buttons */}
          <ul className="navbar-nav ms-auto align-items-center gap-2">
            {isLoggedIn ? (
              <>
                <li className="nav-item">
                  <div
                    className="d-flex align-items-center bg-light text-primary rounded-circle justify-content-center shadow-sm"
                    style={{
                      width: "40px",
                      height: "40px",
                      fontWeight: "bold",
                      fontSize: "16px",
                    }}
                    title={user?.email}
                  >
                    {user?.email ? user.email.charAt(0).toUpperCase() : <FaUserCircle size={22} />}
                  </div>
                </li>

                <li className="nav-item">
                  <button
                    className="btn btn-outline-danger fw-semibold px-3"
                    onClick={handleLogout}
                  >
                    Logout
                  </button>
                </li>
              </>
            ) : (
              <li className="nav-item">
                <Link className="btn btn-light fw-semibold px-4" to="/">
                  Login
                </Link>
              </li>
            )}

            {/* Premium Button */}
            <li className="nav-item">
              <Link to="/premium" className="text-decoration-none">
                <button
                  className="btn fw-semibold text-dark px-4 py-2 rounded-pill border-0"
                  style={{
                    background: "linear-gradient(90deg, #FFD700, #FFB300)",
                    boxShadow: "0 4px 12px rgba(255, 193, 7, 0.4)",
                    transition: "all 0.3s ease",
                  }}
                  onMouseEnter={(e) =>
                    (e.currentTarget.style.transform = "scale(1.07)")
                  }
                  onMouseLeave={(e) =>
                    (e.currentTarget.style.transform = "scale(1)")
                  }
                >
                  <i className="bi bi-gem me-2"></i> Go Premium
                </button>
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
