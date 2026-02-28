const { mongoose } = require("mongoose");

const organisation = new mongoose.Schema(
  {
    organisationId: {
      type: String,
      required: [true, "Organisation ID is required"],
      unique: true,
      trim: true,
      index: true,
    },

    organisationName: {
      type: String,
      required: [true, "Organisation name is required"],
      trim: true,
    },

    organisationAdminId: {
      type: String,
      required: false,
      default: null,
      sparse: true,
    },

    organisationSuperAdminId: {
      type: String,
      required: [true, "Organisation super admin ID is required"],
    },

    status: {
      type: String,
      enum: ["pending_admin", "active", "suspended", "inactive"],
      default: "pending_admin",
    },
  },
  {
    timestamps: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true },
  },
);

const Organisation = mongoose.model("Organisation", organisation);

module.exports = { Organisation };
