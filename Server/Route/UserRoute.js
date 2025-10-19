const express = require("express");
const { createUser, loginUser,verifyotp, verifyToken,forgotPassword,resetPassword,upgradeToPremium } = require("../Controller/UserController");

const router = express.Router();

router.post("/create", createUser);
router.post("/login", loginUser);
router.post("/forgot-password", forgotPassword);
router.post("/reset-password", resetPassword);
router.post("/verify-otp", verifyotp);
router.put("/upgrade", verifyToken, upgradeToPremium);


router.get("/profile", verifyToken, async (req, res) => {
  res.json({ message: "Protected route accessed!", userId: req.user.id });
});

module.exports = router;
