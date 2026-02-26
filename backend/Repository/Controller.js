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
} = require("../Features/FeatureFlag");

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
  console.log("get all users started");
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

module.exports = {
  createUser,
  getAllUsers,
  isUserIdExist,
  validateLogin,
  addFeatureFlag,
  updateFeatureFlag,
  deleteFeatureFlag,
  getOrganisationFeatureFlags,
};
