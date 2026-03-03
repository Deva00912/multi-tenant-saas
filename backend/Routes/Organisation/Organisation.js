const express = require("express");
const jwtAuth = require("../../ApiValidation/Auth/authJWT.js");
const { validateSchema } = require("../../ApiValidation/ApiValidator.js");
const {
  addOrganisation,
  updateOrganisation,
  deleteOrganisation,
  getOrganisationDetails,
  getSuperAdminOrganisations,
} = require("../../Repository/Controller.js");

const identifyOrganisationErrors = (error) => {
  if (error.code === 11000) {
    return { statusCode: 400, message: "Organisation already exists" };
  }
  if (error.name === "OrganisationError") {
    return { statusCode: 400, message: error.message };
  } else {
    return { statusCode: 500, message: error.message };
  }
};

const organisationRouter = express.Router();

organisationRouter.put(
  "/addOrganisation",
  validateSchema("addOrganisation"),
  jwtAuth,
  async (req, res) => {
    try {
      const organisation = { ...req.body };
      const response = await addOrganisation(organisation);
      return res.status(201).json({ ...response, ackStatus: "completed" });
    } catch (error) {
      const result = identifyOrganisationErrors(error);
      return res
        .status(result.statusCode)
        .json({ message: result.message, ackStatus: "completed" });
    }
  },
);

organisationRouter.patch(
  "/updateOrganisation",
  validateSchema("updateOrganisation"),
  jwtAuth,
  async (req, res) => {
    try {
      const data = { ...req.body };
      const response = await updateOrganisation(data?.organisationId, data);
      return res.status(200).json({ ...response, ackStatus: "completed" });
    } catch (error) {
      const result = identifyOrganisationErrors(error);
      return res
        .status(result.statusCode)
        .json({ message: result.message, ackStatus: "completed" });
    }
  },
);

organisationRouter.delete(
  "/deleteOrganisation/:id",
  jwtAuth,
  async (req, res) => {
    try {
      const organisationId = req.params.id;
      const response = await deleteOrganisation(organisationId);
      return res.status(200).json({ ...response, ackStatus: "completed" });
    } catch (error) {
      const result = identifyOrganisationErrors(error);
      return res
        .status(result.statusCode)
        .json({ message: result.message, ackStatus: "completed" });
    }
  },
);

organisationRouter.post(
  "/checkOrganisationId/",
  validateSchema("checkOrganisationId"),
  jwtAuth,
  async (req, res) => {
    try {
      const organisationId = req.body.organisationId;
      const response = await getOrganisationDetails(organisationId);
      return res.status(200).json({ ...response, ackStatus: "completed" });
    } catch (error) {
      const result = identifyOrganisationErrors(error);
      return res
        .status(result.statusCode)
        .json({ message: result.message, data: [], ackStatus: "completed" });
    }
  },
);

organisationRouter.post(
  "/getSuperAdminOrganisations",
  validateSchema("getSuperAdminOrganisations"),
  jwtAuth,
  async (req, res) => {
    try {
      const superAdminId = req.body.superAdminId;
      const response = await getSuperAdminOrganisations(superAdminId);
      return res.status(200).json({ ...response, ackStatus: "completed" });
    } catch (error) {
      const result = identifyOrganisationErrors(error);
      return res
        .status(result.statusCode)
        .json({ message: result.message, data: [], ackStatus: "completed" });
    }
  },
);

module.exports = {
  organisationRouter,
};
