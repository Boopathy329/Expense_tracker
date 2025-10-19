import React, { useState, useEffect } from "react";
import axios from "axios";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { useNavigate } from "react-router-dom";

const Expenses = () => {
  const [form, setForm] = useState({
    name: "",
    description: "",
    category: "",
    amount: "",
    date: "",
  });
  const [expenses, setExpenses] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [page, setPage] = useState(1);
  const [totalPage, setTotalPage] = useState(1);
  const [loading, setLoading] = useState(false);

  const token = localStorage.getItem("token");
  const isPremium = localStorage.getItem("isPremium") === "true";
  const navigate = useNavigate();
  const limit = 5;

  useEffect(() => {
    fetchExpenses();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [page]);

  const fetchExpenses = async () => {
    if (!token) {
      toast.error("Please log in first!");
      navigate("/");
      return;
    }

    try {
      setLoading(true);
      const { data } = await axios.get(
        `http://localhost:5000/api/expenses?page=${page}&limit=${limit}`,
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      setExpenses(data.expenses || []);
      setTotalPage(data.totalPage || 1);
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to fetch expenses", {
        toastId: "fetch-error",
      });
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const { name, description, category, amount, date } = form;
    if (!name || !description || !category || !amount || !date) {
      toast.error("Please fill in all required fields", { toastId: "empty" });
      return;
    }

    try {
      setLoading(true);

      if (editingId) {
        if (!isPremium) {
          toast.warning("Upgrade to Premium to edit expenses!", {
            toastId: "upgrade-edit",
          });
          navigate("/premium");
          return;
        }

        await axios.put(
          `http://localhost:5000/api/expenses/${editingId}`,
          form,
          { headers: { Authorization: `Bearer ${token}` } }
        );

        toast.dismiss();
        toast.success("Expense updated successfully!", {
          autoClose: 2000,
          toastId: "update-success",
        });
        setEditingId(null);
      } else {
        await axios.post("http://localhost:5000/api/expenses/create", form, {
          headers: { Authorization: `Bearer ${token}` },
        });

        toast.dismiss();
        toast.success("Expense added successfully!", {
          autoClose: 2000,
          toastId: "add-success",
        });
      }

      setForm({
        name: "",
        description: "",
        category: "",
        amount: "",
        date: "",
      });

      setTimeout(fetchExpenses, 500);
    } catch (err) {
      toast.error(err.response?.data?.message || "Error processing expense", {
        toastId: "submit-error",
      });
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (expense) => {
    if (!isPremium) {
      toast.warning("Upgrade to Premium to edit expenses!", {
        toastId: "upgrade-edit",
      });
      navigate("/premium");
      return;
    }

    setForm({
      name: expense.name,
      description: expense.description,
      category: expense.category,
      amount: expense.amount,
      date: expense.date?.slice(0, 10) || "",
    });

    setEditingId(expense._id);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleDelete = async (id) => {
    if (!isPremium) {
      toast.warning("Upgrade to Premium to delete expenses!", {
        toastId: "upgrade-delete",
      });
      navigate("/premium");
      return;
    }

    if (!window.confirm("Are you sure you want to delete this expense?"))
      return;

    try {
      await axios.delete(`http://localhost:5000/api/expenses/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });

      toast.dismiss();
      toast.success("Expense deleted successfully!", {
        autoClose: 2000,
        toastId: "delete-success",
      });
      setTimeout(fetchExpenses, 400);
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to delete expense", {
        toastId: "delete-error",
      });
    }
  };

  return (
    <div className="container-fluid py-4" style={{ minHeight: "100vh" }}>
      <div className="container">
        <h2 className="text-center fw-bold text-primary mb-5">
          {editingId ? "Edit Expense" : "Add New Expense"}
        </h2>

        {/* Expense Form */}
        <div className="row justify-content-center mb-5">
          <div className="col-lg-8 col-md-10">
            <div
              className="card shadow-lg border-0 rounded-4"
              style={{
                background: "rgba(255,255,255,0.85)",
                backdropFilter: "blur(10px)",
              }}
            >
              <div className="card-body p-4">
                <form onSubmit={handleSubmit} className="row g-3">
                  <div className="col-md-6">
                    <label className="form-label fw-semibold">Name *</label>
                    <input
                      type="text"
                      className="form-control shadow-sm"
                      name="name"
                      value={form.name}
                      onChange={handleChange}
                      placeholder="Enter expense name"
                    />
                  </div>

                  <div className="col-md-6">
                    <label className="form-label fw-semibold">Category *</label>
                    <select
                      className="form-select shadow-sm"
                      name="category"
                      value={form.category}
                      onChange={handleChange}
                    >
                      <option value="">Select Category</option>
                      <option value="Food">Food</option>
                      <option value="Transport">Transport</option>
                      <option value="Entertainment">Entertainment</option>
                      <option value="Bills">Bills</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>

                  <div className="col-md-6">
                    <label className="form-label fw-semibold">Amount *</label>
                    <input
                      type="number"
                      className="form-control shadow-sm"
                      name="amount"
                      value={form.amount}
                      onChange={handleChange}
                      placeholder="Enter amount"
                    />
                  </div>

                  <div className="col-md-6">
                    <label className="form-label fw-semibold">Date *</label>
                    <input
                      type="date"
                      className="form-control shadow-sm"
                      name="date"
                      value={form.date}
                      onChange={handleChange}
                    />
                  </div>

                  <div className="col-12">
                    <label className="form-label fw-semibold">
                      Description *
                    </label>
                    <textarea
                      className="form-control shadow-sm"
                      name="description"
                      value={form.description}
                      onChange={handleChange}
                      rows={2}
                      placeholder="Enter short description"
                    ></textarea>
                  </div>

                  <div className="col-12 text-center mt-3">
                    <button
                      type="submit"
                      className="btn btn-primary px-4 py-2 fw-semibold shadow-sm"
                      disabled={loading}
                    >
                      {loading
                        ? "Processing..."
                        : editingId
                        ? "Update Expense"
                        : "Add Expense"}
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>

        {/* Expense Table */}
        <div className="card shadow-lg border-0 rounded-4 mb-3">
          <div
            className="card-body"
            style={{
              background: "rgba(255,255,255,0.9)",
              backdropFilter: "blur(6px)",
            }}
          >
            <h4 className="text-center text-primary mb-4 fw-bold">
              Your Expenses
            </h4>

            {loading ? (
              <p className="text-center text-muted">Loading...</p>
            ) : expenses.length === 0 ? (
              <p className="text-center text-muted mb-0">No expenses found.</p>
            ) : (
              <div className="table-responsive">
                <table className="table table-hover align-middle text-center">
                  <thead className="table-primary">
                    <tr>
                      <th>Name</th>
                      <th>Description</th>
                      <th>Category</th>
                      <th>Amount</th>
                      <th>Date</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {expenses.map((exp) => (
                      <tr key={exp._id}>
                        <td>{exp.name}</td>
                        <td>{exp.description}</td>
                        <td>
                          <span className="badge bg-info text-dark">
                            {exp.category}
                          </span>
                        </td>
                        <td className="fw-semibold text-success">
                          ₹{exp.amount}
                        </td>
                        <td>
                          {exp.date
                            ? new Date(exp.date).toLocaleDateString()
                            : "-"}
                        </td>
                        <td>
                          <button
                            className="btn btn-sm btn-outline-warning me-2"
                            onClick={() => handleEdit(exp)}
                            disabled={!isPremium}
                          >
                            Edit
                          </button>
                          <button
                            className="btn btn-sm btn-outline-danger"
                            onClick={() => handleDelete(exp._id)}
                            disabled={!isPremium}
                          >
                            Delete
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>

        {/* Pagination */}
        <div className="d-flex justify-content-center align-items-center gap-2 mb-5">
          <button
            className="btn btn-outline-secondary btn-sm"
            onClick={() => setPage((p) => Math.max(p - 1, 1))}
            disabled={page === 1}
          >
            Prev
          </button>
          <span className="fw-semibold">
            Page {page} of {totalPage}
          </span>
          <button
            className="btn btn-outline-secondary btn-sm"
            onClick={() => setPage((p) => Math.min(p + 1, totalPage))}
            disabled={page === totalPage}
          >
            Next
          </button>
        </div>
      </div>

      {/* ✅ Toastify container (auto close + prevent duplicate toasts) */}
      <ToastContainer position="top-center" autoClose={2000} limit={1} />
    </div>
  );
};

export default Expenses;
