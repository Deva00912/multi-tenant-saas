const {
  addOrganisationInDB,
  findOrganisationById,
  updateOrganisationInDB,
  deleteOrganisationInDB,
  getOrganisationFromDB,
} = require("../Services/Organisation");
const { isObject } = require("../Services/Utils/Constant");

const throwOrganisationError = (message) => {
  const error = new Error(message);
  error.name = "OrganisationError";
  throw error;
};

const addOrganisationFeature = async (organisationData) => {
  if (!isObject(organisationData) || !organisationData.organisationName) {
    throwOrganisationError("Organisation data cannot be empty");
  }
  if (!organisationData.organisationSuperAdminId) {
    throwOrganisationError("Super Admin ID is required");
  }

  if (!organisationData.organisationId) {
    throwOrganisationError("Organisation ID is required");
  }
  organisationData.createdBy = organisationData?.organisationSuperAdminId;
  const response = await addOrganisationInDB(organisationData);
  return { message: "Organisation Added!", data: response };
};

const updateOrganisationFeature = async (organisationId, data) => {
  if (!organisationId) {
    throwOrganisationError("Organisation Id cannot be empty");
  }
  if (!isObject(data)) {
    throwOrganisationError("Organisation data cannot be empty");
  }
  const organisation = await findOrganisationById(organisationId);
  if (!isObject(organisation)) {
    throwOrganisationError("Organisation not found!");
  }
  const updatedOrganisation = await updateOrganisationInDB(
    organisationId,
    data,
  );

  return { message: "Organisation updated", data: updatedOrganisation };
};

const deleteOrganisationFeature = async (organisationId) => {
  if (!organisationId) {
    throwOrganisationError("Organisation Id cannot be empty");
  }
  const response = await findOrganisationById(organisationId);
  if (!isObject(response)) {
    throwOrganisationError("Organisation not found!");
  }
  const deletedOrganisation = await deleteOrganisationInDB(organisationId);
  return { message: "Organisation deleted", data: deletedOrganisation };
};

const getOrganisationDetailsFeature = async (organisationId) => {
  if (!organisationId) {
    throwOrganisationError("Organisation Id cannot be empty");
  }
  const response = await getOrganisationFromDB(organisationId);
  if (!response.length) {
    throwOrganisationError("No Organisation Details");
  }
  return { message: "Organisation Details", data: response };
};

module.exports = {
  addOrganisationFeature,
  updateOrganisationFeature,
  deleteOrganisationFeature,
  getOrganisationDetailsFeature,
};
