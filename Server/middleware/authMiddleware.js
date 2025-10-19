const jwt = require("jsonwebtoken");
const User = require("../Model/UserModel")

const verifyToken = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return res.status(401).json({ message: "No token provided" });
    }

    const token = authHeader.split(" ")[1];
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = await User.findById(decoded.id).select("-password");
    next();
  } catch (error) {
    res.status(401).json({ message: "Invalid or expired token" });
  }
};

const isPremium = (req, res, next) => {
  if (!req.user.isPremium) {
    return res.status(403).json({ message: "Premium access required" });
  }
  next();
};

module.exports = { verifyToken, isPremium }; 
