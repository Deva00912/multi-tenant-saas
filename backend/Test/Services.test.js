require("dotenv").config();
const mongoose = require("mongoose");
const {
  getAllUsersFromDB,
  createUserInDB,
  getUserFromDB,
} = require("../Services/UserServices");
const {
  addFeatureFlagInDB,
  updateFeatureFlagInDB,
  findFeatureFlagByFeatureId,
  deleteFeatureFlagInDB,
  getOrganisationFeatureFlagsFromDB,
} = require("../Services/FeatureFlag");
const {
  addOrganisationInDB,
  updateOrganisationInDB,
  findOrganisationById,
  deleteOrganisationInDB,
} = require("../Services/Organisation");
const { generateRandomUserId } = require("../Services/Utils/Constant");

// dynamic import
let expect;
let chai;

before(async () => {
  chai = await import("chai");
  expect = chai.expect;
});

mongoose
  .connect(process.env.MONGO_URI)
  .then(async () => {
    console.log("MongoDB connected");
  })
  .catch((err) => console.error("MongoDB connection error:", err));

let featureId = "";
let organisationId = "";

describe("Testing Services", () => {
  describe("User Services", () => {
    it("Getting all Users", async () => {
      const response = await getAllUsersFromDB();
      expect(response).to.be.a("array");
    });

    it("Creating a new User - organisation admin", async () => {
      const user = {
        userId: generateRandomUserId(),
        fullName: "Test User",
        password: "ValidPass123!",
        organisationId: "testorg1",
        userRole: "organisationadmin",
      };
      const response = await createUserInDB(user);
      expect(response).to.be.a("object");
    });

    it("Creating a new User - super admin", async () => {
      const user = {
        userId: generateRandomUserId(),
        fullName: "Test User",
        password: "ValidPass123!",
        organisationId: "testorg1",
        userRole: "superadmin",
      };
      const response = await createUserInDB(user);
      expect(response).to.be.a("object");
    });

    it("Creating a new User - enduser", async () => {
      const user = {
        userId: generateRandomUserId(),
        fullName: "Test User",
        password: "ValidPass123!",
        organisationId: "testorg1",
        userRole: "superadmin",
      };
      const response = await createUserInDB(user);
      expect(response).to.be.a("object");
    });

    it("Creating a new User - invalid user role", async () => {
      const user = {
        userId: generateRandomUserId(),
        fullName: "Test User",
        password: "ValidPass123!",
        organisationId: "testorg1",
        userRole: "invalidrole",
      };
      try {
        await createUserInDB(user);
      } catch (error) {
        expect(error.message).to.be.a("string");
      }
    });

    it("Getting a User by userId", async () => {
      const user = {
        userId: generateRandomUserId(),
        fullName: "Test User",
        password: "ValidPass123!",
        organisationId: "testorg1",
        userRole: "superadmin",
      };
      const createdUser = await createUserInDB(user);
      const response = await getUserFromDB(createdUser.userId);
      expect(response).to.be.a("object");
    });

    it("Getting a User by userId - non-existent user", async () => {
      const response = await getUserFromDB("nonexistentuser123");
      expect(response).to.be.null;
    });
  });

  describe("FeatureFlags Services", () => {
    before(async () => {
      // Create a feature flag to be used in update and delete tests
      const featureFlag = {
        userId: "johndoe123_",
        organisationId: "testorg1",
        featureName: generateRandomUserId(),
        featureStatus: false,
        createdBy: "johndoe123_",
      };
      const createdFeatureFlag = await addFeatureFlagInDB(featureFlag);
      featureId = createdFeatureFlag?.featureId.toString();
    });
    it("Creating a new Feature Flag", async () => {
      const featureFlag = {
        userId: "johndoe123_",
        organisationId: "testorg1",
        featureName: generateRandomUserId(),
        featureStatus: false,
        createdBy: "johndoe123_",
      };
      const response = await addFeatureFlagInDB(featureFlag);
      expect(response).to.be.a("object");
    });

    it("Creating a duplicate Feature Flag gives error", async () => {
      const featureFlag = {
        userId: "johndoe123_",
        organisationId: "testorg1",
        featureName: "Test Feature Flag",
        featureStatus: false,
        createdBy: "johndoe123_",
      };
      let code = 0;
      try {
        await addFeatureFlagInDB(featureFlag);
      } catch (error) {
        code = error.code;
      }
      expect(code).to.be.equal(11000);
    });

    it("Update an existing Feature Flag", async () => {
      const featureFlag = {
        userId: "johndoe123_",
        organisationId: "testorg1",
        featureName: "Test Feature Flag 2",
        featureStatus: true,
        createdBy: "johndoe123_",
      };

      //   const featureId = "69a267c4d736594d62f50cb0";
      const response = await updateFeatureFlagInDB(featureId, featureFlag);
      expect(response).to.be.a("object");
    });

    it("Find Feature Flag by featureId", async () => {
      //   const featureId = "69a267c4d736594d62f50cb0";
      const response = await findFeatureFlagByFeatureId(featureId);
      expect(response).to.be.a("object");
    });

    it("delete Feature Flag by featureId", async () => {
      const response = await deleteFeatureFlagInDB(featureId);
      expect(response).to.be.a("object");
    });

    it("Getting Organisation FeautreFlags - with an existing organisationId", async () => {
      const organisationId = "testorg1";
      const response = await getOrganisationFeatureFlagsFromDB(organisationId);

      expect(response).to.be.a("array");
    });
  });

  describe("Organisation Services", () => {
    before(async () => {
      // Create a organisation to be used in update and delete tests
      const featureFlag = {
        organisationId: generateRandomUserId(),
        organisationName: generateRandomUserId(),
        organisationAdminId: "",
        organisationSuperAdminId: "johndoe123_",
        status: "active",
      };
      const createdOrganisation = await addOrganisationInDB(featureFlag);
      organisationId = createdOrganisation?.organisationId.toString();
    });

    it("Creating a new Organisation", async () => {
      const organisation = {
        organisationId: generateRandomUserId(),
        organisationName: generateRandomUserId(),
        organisationAdminId: "",
        organisationSuperAdminId: "johndoe123_",
        status: "active",
      };
      const response = await addOrganisationInDB(organisation);
      expect(response).to.be.a("object");
    });

    it("Creating a duplicate Organisation gives error", async () => {
      const organisation = {
        organisationId: "testorg1",
        organisationName: generateRandomUserId(),
        organisationAdminId: "",
        organisationSuperAdminId: "johndoe123_",
        status: "active",
      };
      let code = 0;
      try {
        await addOrganisationInDB(organisation);
      } catch (error) {
        code = error.code;
      }
      expect(code).to.be.equal(11000);
    });

    it("Update an existing Organisation", async () => {
      const organisation = {
        organisationId: organisationId,
        organisationName: generateRandomUserId(),
        organisationAdminId: "dummy123_",
        organisationSuperAdminId: "johndoe123_",
        status: "active",
      };

      const response = await updateOrganisationInDB(
        organisationId,
        organisation,
      );
      expect(response).to.be.a("object");
    });

    it("Find Organisation by organisationId", async () => {
      const response = await findOrganisationById(organisationId);
      expect(response).to.be.a("object");
    });

    it("delete Organisation by organisationId", async () => {
      const response = await deleteOrganisationInDB(organisationId);
      expect(response).to.be.a("object");
    });
  });
});
