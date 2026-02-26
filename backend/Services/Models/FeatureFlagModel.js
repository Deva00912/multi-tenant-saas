const { mongoose } = require("mongoose");

const featureFlagModel = new mongoose.Schema(
  {
    featureId: {
      type: mongoose.Schema.Types.ObjectId,
      default: () => new mongoose.Types.ObjectId(),
      unique: true,
      required: true,
    },
    userId: {
      type: String,
      required: true,
    },

    featureName: {
      type: String,
      required: true,
      trim: true,
      lowercase: true,
    },

    featureStatus: {
      type: Boolean,
      required: true,
      default: false,
    },

    organisationId: {
      type: String,
      required: true,
    },

    createdBy: {
      type: String,
      required: true,
    },

    lastModifiedBy: {
      type: String,
    },
  },
  {
    timestamps: true,
  },
);

featureFlagModel.index({ userId: 1 });
featureFlagModel.index(
  { organisationId: 1, featureName: 1 },
  { unique: true }, // This ensures one feature per org, but userId can have multiple
);

featureFlagModel.index({ featureStatus: 1 });

const FeatureFlag = mongoose.model("FeatureFlag", featureFlagModel);

module.exports = { FeatureFlag };
