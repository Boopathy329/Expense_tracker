const express = require("express");
const {
  createExpense,
  getExpenses,
  updateExpense,
  deleteExpense,
  checkPremium,
} = require("../Controller/ExpenseController");
const { verifyToken } = require("../Controller/UserController");

const router = express.Router();


router.post("/create", verifyToken, createExpense);
router.get("/", verifyToken, getExpenses);
router.put("/:id", verifyToken, checkPremium, updateExpense);
router.delete("/:id", verifyToken, checkPremium, deleteExpense);

module.exports = router;
