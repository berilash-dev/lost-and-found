const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const User = require("../models/User");

// Makes a "visitor pass" with the user's ID and role, stamped with our secret key, valid for 7 days
const createToken = (user) =>
  jwt.sign({ id: user._id, role: user.role }, process.env.JWT_SECRET, {
    expiresIn: "7d",
  });

// ---------- SIGNUP ----------
exports.register = async (req, res) => {
  try {
    const { name, email, password, phone } = req.body;

    // 1. Make sure the required fields are filled in
    if (!name || !email || !password) {
      return res.status(400).json({ message: "Name, email and password are required" });
    }

    // 2. Check the email isn't already used
    const existing = await User.findOne({ email: email.toLowerCase() });
    if (existing) {
      return res.status(400).json({ message: "Email already registered" });
    }

    // 3. Scramble the password
    const hashedPassword = await bcrypt.hash(password, 10);

    // 4. Save the new user (role is automatically "student")
    const user = await User.create({ name, email, password: hashedPassword, phone });

    // 5. Send back a visitor pass + basic info (never the password)
    res.status(201).json({
      token: createToken(user),
      user: { id: user._id, name: user.name, email: user.email, role: user.role },
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// ---------- LOGIN ----------
exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: "Email and password are required" });
    }

    // 1. Find the user by email
    const user = await User.findOne({ email: email.toLowerCase() });

    // 2. Compare the typed password with the scrambled one
    const passwordOk = user && (await bcrypt.compare(password, user.password));

    // Same message whether the email or the password is wrong,
    // so attackers can't find out which emails are registered
    if (!passwordOk) {
      return res.status(401).json({ message: "Invalid email or password" });
    }

    // 3. Send back a visitor pass
    res.json({
      token: createToken(user),
      user: { id: user._id, name: user.name, email: user.email, role: user.role },
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  } 
};
// WHO AM I: GET /api/auth/me (must be logged in)
exports.getMe = (req, res) => {
  res.json(req.user);
};