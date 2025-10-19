import React from "react";
import { Outlet } from "react-router-dom";
import Navbar from "./Navbar";
import Footer from "./Footer";

const View = () => {
  return (
    <div className="d-flex flex-column min-vh-100">
      <Navbar />
      <main className="flex-grow-1">
        <Outlet /> {/* This is where page components like Home/Dashboard appear */}
      </main>
      <Footer /> {/* Always visible at bottom */}
    </div>
  );
};

export default View;
