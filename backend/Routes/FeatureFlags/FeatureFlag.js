const express = require("express");
const jwtAuth = require("../../ApiValidation/Auth/authJWT.js");
const { validateSchema } = require("../../ApiValidation/ApiValidator.js");
const {
  addFeatureFlag,
  updateFeatureFlag,
  deleteFeatureFlag,
  getOrganisationFeatureFlags,
  getFeatureFlagFromOrganisation,
} = require("../../Repository/Controller.js");

const identifyFeatureFlagErrors = (error) => {
  if (error.code === 11000) {
    return { statusCode: 400, message: "Feature flag already exists" };
  }
  if (error.name === "FeatureFlagError") {
    return { statusCode: 400, message: error.message };
  } else {
    return { statusCode: 500, message: error.message };
  }
};

const featureFlagRouter = express.Router();
featureFlagRouter.put(
  "/addFeatureFlag",
  validateSchema("addFeatureFlag"),
  jwtAuth,
  async (req, res) => {
    try {
      const feature = { ...req.body };
      const response = await addFeatureFlag(feature);
      return res.status(201).json({ ...response, ackStatus: "completed" });
    } catch (error) {
      const result = identifyFeatureFlagErrors(error);
      return res
        .status(result.statusCode)
        .json({ message: result.message, ackStatus: "completed" });
    }
  },
);

featureFlagRouter.patch(
  "/updateFeatureFlag",
  validateSchema("updateFeatureFlag"),
  jwtAuth,
  async (req, res) => {
    try {
      const data = { ...req.body };
      const response = await updateFeatureFlag(data?.featureId, data);
      return res.status(200).json({ ...response, ackStatus: "completed" });
    } catch (error) {
      const result = identifyFeatureFlagErrors(error);
      return res
        .status(result.statusCode)
        .json({ message: result.message, ackStatus: "completed" });
    }
  },
);

featureFlagRouter.delete(
  "/deleteFeatureFlag/:id",
  jwtAuth,
  async (req, res) => {
    try {
      const featureId = req.params.id;
      const response = await deleteFeatureFlag(featureId);
      return res.status(200).json({ ...response, ackStatus: "completed" });
    } catch (error) {
      const result = identifyFeatureFlagErrors(error);
      return res
        .status(result.statusCode)
        .json({ message: result.message, ackStatus: "completed" });
    }
  },
);

featureFlagRouter.post(
  "/findOrganisationFeatureFlags/",
  jwtAuth,
  async (req, res) => {
    try {
      const organisationId = req.body.organisationId;
      const response = await getOrganisationFeatureFlags(organisationId);
      return res.status(200).json({ ...response, ackStatus: "completed" });
    } catch (error) {
      const result = identifyFeatureFlagErrors(error);
      return res
        .status(result.statusCode)
        .json({ message: result.message, data: [], ackStatus: "completed" });
    }
  },
);

featureFlagRouter.post("/checkfeatureFlag/", async (req, res) => {
  try {
    const organisationId = req.body.organisationId;
    const featureName = req.body.featureName;
    const response = await getFeatureFlagFromOrganisation(
      organisationId,
      featureName,
    );
    return res.status(200).json({ ...response, ackStatus: "completed" });
  } catch (error) {
    const result = identifyFeatureFlagErrors(error);
    return res
      .status(result.statusCode)
      .json({ message: result.message, data: [], ackStatus: "completed" });
  }
});

module.exports = {
  featureFlagRouter,
};
