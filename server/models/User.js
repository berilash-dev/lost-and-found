const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    password: {
      type: String,
      required: true,
      minlength: 6,
    },
    phone: {
      type: String,
      trim: true,
    },
    // NEW: who this user is
    role: {
      type: String,
      enum: ["student", "admin"],
      default: "student", // everyone who signs up is a student
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("User", userSchema);