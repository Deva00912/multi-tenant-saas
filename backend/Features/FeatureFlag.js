const {
  addFeatureFlagInDB,
  findFeatureFlagByFeatureId,
  updateFeatureFlagInDB,
  deleteFeatureFlagInDB,
  getOrganisationFeatureFlagsFromDB,
  getOrganisationFeatureFlagFromDB,
} = require("../Services/FeatureFlag");
const { findOrganisationById } = require("../Services/Organisation");
const { isValidObject, isValidArray } = require("../Services/Utils/Constant");

const throwFeatureFlagError = (message) => {
  const error = new Error(message);
  error.name = "FeatureFlagError";
  throw error;
};

const addFeatureFlagFeature = async (feature) => {
  if (!isValidObject(feature) || !feature?.featureName) {
    throwFeatureFlagError("Feature cannot be empty");
  }

  if (!feature.userId) {
    throwFeatureFlagError("UserId is required");
  }

  if (!feature.organisationId) {
    throwFeatureFlagError("OrganisationId is required");
  }
  feature.createdBy = feature?.userId;
  const res = await addFeatureFlagInDB(feature);
  return { message: "Feature Added!", data: res };
};

const updateFeatureFlagFeature = async (featureId, data) => {
  if (!featureId) {
    throwFeatureFlagError("FeatureId is required");
  }
  if (!isValidObject(data)) {
    throwFeatureFlagError("Feature cannot be empty");
  }
  const featureByFeatureId = await findFeatureFlagByFeatureId(featureId);
  if (!isValidObject(featureByFeatureId)) {
    throwFeatureFlagError("Feature not found!");
  }
  const updatedFeature = await updateFeatureFlagInDB(featureId, data);

  return { message: "Feature updated", data: updatedFeature };
};

const deleteFeatureFlagFeature = async (featureId) => {
  if (!featureId) {
    throwFeatureFlagError("FeatureId cannot be empty!");
  }
  const response = await findFeatureFlagByFeatureId(featureId);
  if (!isValidObject(response)) {
    throwFeatureFlagError("Feature not found!");
  }
  const deletedFeature = await deleteFeatureFlagInDB(featureId);
  return { message: "Feature deleted", data: deletedFeature };
};

const getOrganisationFeatureFlagsFeature = async (organisationId) => {
  if (!organisationId) {
    throwFeatureFlagError("OrganisationId is required");
  }
  const organisation = await findOrganisationById(organisationId);
  if (!isValidObject(organisation)) {
    throwFeatureFlagError("Organisation not found!");
  }
  const response = await getOrganisationFeatureFlagsFromDB(organisationId);
  if (!isValidArray(response)) {
    throwFeatureFlagError("No Features");
  }
  return { message: "Organisation Features", data: response };
};

const getFeatureFlagFromOrganisationFeature = async (
  organisationId,
  featureName,
) => {
  if (!organisationId) {
    throwFeatureFlagError("OrganisationId is required");
  }
  if (!featureName) {
    throwFeatureFlagError("FeatureName is required");
  }
  const organisation = await findOrganisationById(organisationId);
  if (!isValidObject(organisation)) {
    throwFeatureFlagError("Organisation not found!");
  }
  const response = await getOrganisationFeatureFlagFromDB(
    organisationId,
    featureName?.toLowerCase(),
  );
  if (!isValidArray(response)) {
    throwFeatureFlagError("Feature not found");
  }
  return { message: "Feature found", data: response };
};

module.exports = {
  addFeatureFlagFeature,
  updateFeatureFlagFeature,
  deleteFeatureFlagFeature,
  getOrganisationFeatureFlagsFeature,
  getFeatureFlagFromOrganisationFeature,
};
