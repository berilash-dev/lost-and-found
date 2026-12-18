const router = require("express").Router();
const { register, login, getMe } = require("../controllers/authController");
const { protect, adminOnly } = require("../middleware/auth");

router.post("/register", register);
router.post("/login", login);

// Logged-in users only
router.get("/me", protect, getMe);

// Admins only (temporary test route, we'll remove it in phase 3)
router.get("/admin-check", protect, adminOnly, (req, res) => {
  res.json({ message: `Welcome, admin ${req.user.name}` });
});

module.exports = router;