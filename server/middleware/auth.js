const jwt = require("jsonwebtoken");
const User = require("../models/User");

// GUARD 1: Is this person logged in with a real pass?
exports.protect = async (req, res, next) => {
  // The pass is sent in a header like:  Authorization: Bearer <token>
  const header = req.headers.authorization;

  if (!header || !header.startsWith("Bearer ")) {
    return res.status(401).json({ message: "Not logged in" });
  }

  try {
    const token = header.split(" ")[1];

    // Checks the stamp with our secret key. Throws an error if fake, edited or expired
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // Get the latest user details from the database (without the password)
    req.user = await User.findById(decoded.id).select("-password");
    if (!req.user) {
      return res.status(401).json({ message: "User no longer exists" });
    }

    next(); // ✅ let them through
  } catch (err) {
    return res.status(401).json({ message: "Invalid or expired token" });
  }
};

// GUARD 2: Is this person an admin? (always used AFTER protect)
exports.adminOnly = (req, res, next) => {
  if (req.user.role !== "admin") {
    return res.status(403).json({ message: "Admins only" });
  }
  next(); // ✅ let them through
};