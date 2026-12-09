
const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true
    },

    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true
    },

    password: {
      type: String,
      required: true
    },

    // Normal user or VSURAKSHA admin
    role: {
      type: String,
      enum: ["user", "admin"],
      default: "user"
    },

    // Organization to which this employee belongs
    organizationId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Organization",
      default: null
    },

    // Employee's permission inside the organization
    organizationRole: {
      type: String,
      enum: ["owner", "organizationAdmin", "member"],
      default: "member"
    }
  },
  {
    timestamps: true
  }
);

const User = mongoose.model("User", userSchema);

module.exports = User;
