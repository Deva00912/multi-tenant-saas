const mongoose = require("mongoose");

const userModel = new mongoose.Schema(
  {
    userId: {
      type: String,
      required: true,
      unique: true,
    },

    fullName: {
      type: String,
      required: true,
      trim: true,
    },

    password: {
      type: String,
      required: true,
    },

    organisationId: {
      type: String,
      required: true,
    },

    userRole: {
      type: String,
      enum: ["superadmin", "organisationadmin", "enduser"],
      default: "enduser",
      required: true,
    },

    token: {
      type: String,
    },

    createdAt: {
      type: Date,
      default: Date.now,
    },

    updatedAt: {
      type: Date,
      default: Date.now,
    },
  },
  {
    timestamps: true,
  },
);

const User = mongoose.model("User", userModel);

module.exports = { User };
