const {
  addFeatureFlagInDB,
  findFeatureFlagByFeatureId,
  updateFeatureFlagInDB,
  deleteFeatureFlagInDB,
  getOrganisationFeatureFlagsFromDB,
} = require("../Services/FeatureFlag");

const throwFeatureFlagError = (message) => {
  const error = new Error(message);
  error.name = "FeatureFlagError";
  throw error;
};

const addFeatureFlagFeature = async (feature) => {
  if (!feature || !feature.featureName) {
    throwFeatureFlagError("Feature cannot be empty");
  }
  feature.createdBy = feature?.userId;
  const res = await addFeatureFlagInDB(feature);
  console.log({ res });
  return { message: "Feature Added!" };
};

const updateFeatureFlagFeature = async (featureId, data) => {
  console.log({ featureId, data });
  if (!featureId) {
    console.log("np featureId");
    throwFeatureFlagError("Feature not found!");
  }
  if (!data) {
    console.log("no feature data");
    throwFeatureFlagError("Feature cannot be empty");
  }
  const featureByFeatureId = await findFeatureFlagByFeatureId(featureId);
  if (!featureByFeatureId) {
    console.log("feature not found by featureId");
    throwFeatureFlagError("Feature not found!");
  }
  const updatedFeature = await updateFeatureFlagInDB(featureId, data);

  return { message: "Feature updated", data: updatedFeature };
};

const deleteFeatureFlagFeature = async (featureId) => {
  if (!featureId) {
    throwFeatureFlagError("Feature not found!");
  }
  const response = await findFeatureFlagByFeatureId(featureId);
  if (!response) {
    throwFeatureFlagError("Feature not found!");
  }
  const deletedFeature = await deleteFeatureFlagInDB(featureId);
  return { message: "Feature deleted", data: deletedFeature };
};

const getOrganisationFeatureFlagsFeature = async (organisationId) => {
  const response = await getOrganisationFeatureFlagsFromDB(organisationId);
  if (!response.length) {
    throwFeatureFlagError("No Features");
  }
  return { message: "Organisation Features", data: response };
};

module.exports = {
  addFeatureFlagFeature,
  updateFeatureFlagFeature,
  deleteFeatureFlagFeature,
  getOrganisationFeatureFlagsFeature,
};
