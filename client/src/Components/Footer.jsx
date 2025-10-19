import React from "react";
import { motion } from "framer-motion";

const Footer = () => {
  return (
    <motion.footer
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="bg-dark text-light py-3 mt-auto"
    >
      <div className="container text-center">
        <p className="mb-1">💰 Expense Tracker</p>
        <small className="text-muted">
          &copy; {new Date().getFullYear()} All Rights Reserved
        </small>
        <div className="mt-2">
          <a
            href="https://github.com/Boopathy329"
            target="_blank"
            rel="noopener noreferrer"
            className="text-light mx-2"
          >
            GitHub
          </a>
          <a
            href="https://www.linkedin.com/in/boopathy-s72972b306/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-light mx-2"
          >
            LinkedIn
          </a>
        </div>
      </div>
    </motion.footer>
  );
};

export default Footer;
