const mongoose = require("mongoose");
const { FeatureFlag } = require("./Models/FeatureFlagModel");

mongoose.set("bufferCommands", true);

const addFeatureFlagInDB = async (feature) => {
  return await FeatureFlag.create(feature);
};

const updateFeatureFlagInDB = async (featureId, data) => {
  return await FeatureFlag.findOneAndUpdate(
    { featureId: featureId },
    { ...data },
    { returnDocument: "after" },
  );
};

const deleteFeatureFlagInDB = async (featureId) => {
  return await FeatureFlag.findOneAndDelete({ featureId: featureId });
};

const findFeatureFlagByFeatureId = async (featureId) => {
  return await FeatureFlag.findOne({ featureId: featureId });
};

const getOrganisationFeatureFlagsFromDB = async (organisationId) => {
  return await FeatureFlag.find({ organisationId: organisationId });
};

const getOrganisationFeatureFlagFromDB = async (
  organisationId,
  featureName,
) => {
  return await FeatureFlag.find({
    organisationId: organisationId,
    featureName: featureName,
  });
};

module.exports = {
  addFeatureFlagInDB,
  updateFeatureFlagInDB,
  deleteFeatureFlagInDB,
  findFeatureFlagByFeatureId,
  getOrganisationFeatureFlagsFromDB,
  getOrganisationFeatureFlagFromDB,
};
