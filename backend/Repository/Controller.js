const {
  validateUserId,
  validateUserData,
  putCreateUser,
  getGetAllUsers,
  postIsUserIdExists,
  checkPasswordAndLogin,
} = require("../Features/Auth");
const {
  addFeatureFlagFeature,
  deleteFeatureFlagFeature,
  updateFeatureFlagFeature,
  getOrganisationFeatureFlagsFeature,
  getFeatureFlagFromOrganisationFeature,
} = require("../Features/FeatureFlag");
const {
  getOrganisationDetailsFeature,
  deleteOrganisationFeature,
  updateOrganisationFeature,
  addOrganisationFeature,
  getSuperAdminOrganisationsFeature,
} = require("../Features/Organisation");

const throwError = (message, name) => {
  const error = new Error(message);
  error.name = name;
  throw error;
};

const validateLogin = async (email, password) => {
  if (!validateUserId(email)) {
    throwError("Entered userId is invalid", "AuthError");
  }
  return await checkPasswordAndLogin(email, password);
};

const createUser = async (userData) => {
  if (!validateUserData(userData)) {
    throwError("Enter details correctly", "AuthError");
  }
  return await putCreateUser(userData);
};

const getAllUsers = async () => {
  return await getGetAllUsers();
};

const isUserIdExist = async (userId) => {
  if (!validateUserId(userId)) {
    throwError("Invalid userId", "AuthError");
  }
  return await postIsUserIdExists(userId);
};

const addFeatureFlag = async (feature) => {
  return await addFeatureFlagFeature(feature);
};

const updateFeatureFlag = async (featureId, data) => {
  return await updateFeatureFlagFeature(featureId, data);
};

const deleteFeatureFlag = async (featureId) => {
  return await deleteFeatureFlagFeature(featureId);
};

const getOrganisationFeatureFlags = async (organisationId) => {
  return await getOrganisationFeatureFlagsFeature(organisationId);
};

const getFeatureFlagFromOrganisation = async (organisationId, featureName) => {
  return await getFeatureFlagFromOrganisationFeature(
    organisationId,
    featureName,
  );
};

const addOrganisation = async (organisationData) => {
  return await addOrganisationFeature(organisationData);
};

const updateOrganisation = async (organisationId, data) => {
  return await updateOrganisationFeature(organisationId, data);
};

const deleteOrganisation = async (organisationId) => {
  return await deleteOrganisationFeature(organisationId);
};

const getOrganisationDetails = async (organisationId) => {
  return await getOrganisationDetailsFeature(organisationId);
};

const getSuperAdminOrganisations = async (superAdminId) => {
  return await getSuperAdminOrganisationsFeature(superAdminId);
};

module.exports = {
  createUser,
  getAllUsers,
  isUserIdExist,
  validateLogin,
  addFeatureFlag,
  updateFeatureFlag,
  deleteFeatureFlag,
  getOrganisationFeatureFlags,
  addOrganisation,
  updateOrganisation,
  deleteOrganisation,
  getOrganisationDetails,
  getSuperAdminOrganisations,
  getFeatureFlagFromOrganisation,
};
