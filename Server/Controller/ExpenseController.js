const Expense = require("../Model/ExpenseModel");

// ✅ Create new expense
const createExpense = async (req, res) => {
  try {
    const { name, description, category, amount, date } = req.body;
    const userId = req.user.id;

    if (!name || !description || !category || !amount || !date) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const newExpense = new Expense({
      userid: userId,
      name,
      description,
      category,
      amount,
      date,
    });

    await newExpense.save();
    res.status(201).json({
      message: "Expense added successfully",
      expense: newExpense,
    });
  } catch (err) {
    console.error("Error creating expense:", err.message);
    res.status(500).json({ message: "Server error", error: err.message });
  }
};

// ✅ Get all expenses for a user (with pagination)
const getExpenses = async (req, res) => {
  try {
    const userId = req.user.id;
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 5;
    const skip = (page - 1) * limit;

    const totalCount = await Expense.countDocuments({ userid: userId });
    const totalPage = Math.ceil(totalCount / limit);

    const expenses = await Expense.find({ userid: userId })
      .sort({ date: -1 })
      .skip(skip)
      .limit(limit);

    res.status(200).json({ expenses, page, totalPage });
  } catch (err) {
    console.error("Error fetching expenses:", err.message);
    res.status(500).json({ message: "Server error", error: err.message });
  }
};

// ✅ Update expense (Premium Only)
const updateExpense = async (req, res) => {
  try {
    const { id } = req.params;
    const userId = req.user.id;
    const { name, description, category, amount, date } = req.body;

    const expense = await Expense.findOne({ _id: id, userid: userId });
    if (!expense) return res.status(404).json({ message: "Expense not found" });

    expense.name = name || expense.name;
    expense.description = description || expense.description;
    expense.category = category || expense.category;
    expense.amount = amount !== undefined ? amount : expense.amount;
    expense.date = date || expense.date;

    await expense.save();
    res.status(200).json({ message: "Expense updated successfully", expense });
  } catch (err) {
    console.error("Error updating expense:", err.message);
    res.status(500).json({ message: "Server error", error: err.message });
  }
};

// ✅ Delete expense (Premium Only)
const deleteExpense = async (req, res) => {
  try {
    const { id } = req.params;
    const userId = req.user.id;

    const expense = await Expense.findOne({ _id: id, userid: userId });
    if (!expense) return res.status(404).json({ message: "Expense not found" });

    await expense.deleteOne();
    res.status(200).json({ message: "Expense deleted successfully" });
  } catch (err) {
    console.error("Error deleting expense:", err.message);
    res.status(500).json({ message: "Server error", error: err.message });
  }
};

// ✅ Premium Middleware
const checkPremium = (req, res, next) => {
  if (!req.user) return res.status(401).json({ message: "Unauthorized" });
  if (!req.user.isPremium)
    return res.status(403).json({ message: "Premium only feature" });
  next();
};

module.exports = {
  createExpense,
  getExpenses,
  updateExpense,
  deleteExpense,
  checkPremium,
};
