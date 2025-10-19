import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./Components/Home";
import Register from "./Components/Register";
import Dashboard from "./Components/Dashboard";
import Navbar from "./Components/Navbar";
import ExpensesForm from "./Components/ExpensesForm";
import ExpensesList from "./Components/ExpenseList";
import Forgot from "./Components/Forgot";
import Reset from "./Components/Reset";
import Premiumpage from "./Components/Premiumpage";
import Footer from "./Components/Footer";
import VerifyOTP from "./Components/verifyOTP";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/register" element={<Register />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/navbar" element={<Navbar />} />
        <Route path="/expenses" element={<ExpensesForm />} />
        <Route path="/expenselist" element={<ExpensesList />} />
        <Route path="/forgot" element={<Forgot />} />
        <Route path="/reset" element={<Reset />} />
        <Route path="/verify" element={<VerifyOTP />} />
        <Route path="/premium" element={<Premiumpage />} />
      </Routes>
      <ToastContainer position="top-center" autoClose={2000} limit={1} />
    </BrowserRouter>
  );
}

export default App;
