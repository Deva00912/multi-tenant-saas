const Ajv = require("ajv");
const addFormats = require("ajv-formats");
const ajv = new Ajv({ allErrors: true, removeAdditional: "all" });
addFormats(ajv);

const loginUserSchema = require("./Schemas/LoginUser/LoginSchema.json");
const registerUserSchema = require("./Schemas/RegisterUser/RegisterSchema.json");
const isUserIdAvailable = require("./Schemas/RegisterUser/CheckUserIdSchema.json");
const addFeatureSchema = require("./Schemas/FeatureFlag/AddFeatureSchema.json");
const updateFeatureSchema = require("./Schemas/FeatureFlag/UpdateFeatureSchema.json");
const addOrganisationSchema = require("./Schemas/Organisation/AddOrganisation.json");
const updateOrganisationSchema = require("./Schemas/Organisation/UpdateOrganisation.json");
const checkOrganisationIdSchema = require("./Schemas/Organisation/CheckOrganisationId.json");
const getSuperAdminOrganisationsSchema = require("./Schemas/Organisation/GetSuperAdminOrganisations.json");

ajv.addSchema(loginUserSchema, "loginUser");
ajv.addSchema(registerUserSchema, "registerUser");
ajv.addSchema(isUserIdAvailable, "isUserIdAvailable");
ajv.addSchema(addFeatureSchema, "addFeatureFlag");
ajv.addSchema(updateFeatureSchema, "updateFeatureFlag");
ajv.addSchema(addOrganisationSchema, "addOrganisation");
ajv.addSchema(updateOrganisationSchema, "updateOrganisation");
ajv.addSchema(checkOrganisationIdSchema, "checkOrganisationId");
ajv.addSchema(getSuperAdminOrganisationsSchema, "getSuperAdminOrganisations");

const errorResponses = (schemaErrors) => {
  const error = schemaErrors.map((error, index) => {
    return {
      message: error.message,
      index: index,
    };
  });

  return {
    ackStatus: "failed",
    errors: error,
  };
};

const validateSchema = (schemaName) => {
  return (req, res, next) => {
    const valid = ajv.validate(schemaName, req.body);
    if (!valid) {
      return res.status(400).json(errorResponses(ajv.errors));
    }
    return next();
  };
};

module.exports = {
  validateSchema,
};
