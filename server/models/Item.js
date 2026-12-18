const mongoose = require("mongoose");

const itemSchema = new mongoose.Schema(
  {
    type: {
      type: String,
      enum: ["lost", "found"],
      required: true,
    },
    title: {
      type: String,
      required: true,
      trim: true,
    },
    description: {
      type: String,
      required: true,
    },
    category: {
      type: String,
      enum: ["electronics", "books", "id-cards", "keys", "bags", "clothing", "wallet", "other"],
      default: "other",
    },
    location: {
      type: String,
      required: true,
    },
    date: {
      type: Date,
      required: true, // when it was lost or found
    },
    imageUrl: {
      type: String, // filled in Phase 4 (Cloudinary)
    },

    // NEW: admin approval
    approvalStatus: {
      type: String,
      enum: ["pending", "approved", "rejected"],
      default: "pending", // every new post waits for the admin
    },
    rejectionReason: {
      type: String, // admin explains why, if rejected
    },

    // UPDATED: what happened to the item
    status: {
      type: String,
      enum: ["open", "returned", "expired"],
      default: "open",
    },

    postedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
  },
  { timestamps: true }
);

// Keyword search on title and description
itemSchema.index({ title: "text", description: "text" });

module.exports = mongoose.model("Item", itemSchema);