
export const checkPremium = (req, res, next) => {
  if (!req.user) return res.status(401).json({ message: "Unauthorized" });
  if (!req.user.isPremium) return res.status(403).json({ message: "Premium only feature" });
  next();
};
