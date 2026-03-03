const mongoose = require("mongoose");
const { Organisation } = require("./Models/OrganisationModel");

mongoose.set("bufferCommands", true);

const addOrganisationInDB = async (organisation) => {
  return await Organisation.create(organisation);
};

const updateOrganisationInDB = async (organisationId, data) => {
  return await Organisation.findOneAndUpdate(
    { organisationId: organisationId },
    { ...data },
    { returnDocument: "after" },
  );
};

const deleteOrganisationInDB = async (organisationId) => {
  return await Organisation.findOneAndDelete({
    organisationId: organisationId,
  });
};

const findOrganisationById = async (organisationId) => {
  return await Organisation.findOne({ organisationId: organisationId });
};

const getOrganisationFromDB = async (organisationId) => {
  return await Organisation.find({ organisationId: organisationId });
};

const getSuperAdminOrganisationsFromDB = async (superAdminId) => {
  return await Organisation.find({ organisationSuperAdminId: superAdminId });
};

module.exports = {
  addOrganisationInDB,
  updateOrganisationInDB,
  deleteOrganisationInDB,
  findOrganisationById,
  getOrganisationFromDB,
  getSuperAdminOrganisationsFromDB,
};
