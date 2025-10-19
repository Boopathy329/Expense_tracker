const express = require("express");
const mongoose = require("mongoose");
const dotenv = require("dotenv");
const cors = require("cors");

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;


app.use(
  cors({
    origin: "http://localhost:5173", 
    methods: ["GET", "POST", "PUT", "DELETE"],
    credentials: true,
  })
);

app.use(express.json());


app.use((err, req, res, next) => {
  console.error("Server Error:", err.message);
  res.status(500).json({ message: "Server error" });
});


const expenseRoute = require("./Route/ExpenseRoute");
app.use("/api/expenses", expenseRoute);

const userRoute = require("./Route/UserRoute");
app.use("/api/user", userRoute);


mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB connected"))
  .catch((err) => console.error("MongoDB error:", err.message));


app.get("/", (req, res) => {
  console.log("Server is running successfully");
  res.send("Server is running successfully 🚀");
});


app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
