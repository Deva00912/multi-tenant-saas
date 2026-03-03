const {
  addOrganisationInDB,
  findOrganisationById,
  updateOrganisationInDB,
  deleteOrganisationInDB,
  getOrganisationFromDB,
  getSuperAdminOrganisationsFromDB,
} = require("../Services/Organisation");
const { isValidObject } = require("../Services/Utils/Constant");

const throwOrganisationError = (message) => {
  const error = new Error(message);
  error.name = "OrganisationError";
  throw error;
};

const addOrganisationFeature = async (organisationData) => {
  if (!isValidObject(organisationData) || !organisationData.organisationName) {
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
  if (!isValidObject(data)) {
    throwOrganisationError("Organisation data cannot be empty");
  }
  const organisation = await findOrganisationById(organisationId);
  if (!isValidObject(organisation)) {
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
  if (!isValidObject(response)) {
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

const getSuperAdminOrganisationsFeature = async (superAdminId) => {
  if (!superAdminId) {
    throwOrganisationError("SuperAdmin Id cannot be empty");
  }
  const response = await getSuperAdminOrganisationsFromDB(superAdminId);
  if (!response.length) {
    throwOrganisationError("No Organisation Details");
  }
  return { message: "Organisations Details", data: response };
};

module.exports = {
  addOrganisationFeature,
  updateOrganisationFeature,
  deleteOrganisationFeature,
  getOrganisationDetailsFeature,
  getSuperAdminOrganisationsFeature,
};
