require("dotenv").config();
const mongoose = require("mongoose");
const {
  generateRandomUserId,
  generateRandomOrganisationId,
} = require("../Services/Utils/Constant");
const {
  putCreateUser,
  getGetAllUsers,
  postIsUserIdExists,
  validateUserId,
  validateUserData,
  checkPasswordAndLogin,
} = require("../Features/Auth");
const {
  addFeatureFlagFeature,
  updateFeatureFlagFeature,
  deleteFeatureFlagFeature,
  getOrganisationFeatureFlagsFeature,
} = require("../Features/FeatureFlag");
const { addFeatureFlagInDB } = require("../Services/FeatureFlag");
const {
  addOrganisationFeature,
  updateOrganisationFeature,
  deleteOrganisationFeature,
  getOrganisationDetailsFeature,
} = require("../Features/Organisation");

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

describe("Testing Features", () => {
  describe("User Features", () => {
    it("validating user details", async () => {
      const user = {
        userId: generateRandomUserId(),
        password: "Test@1234",
        confirmPassword: "Test@1234",
        fullName: "Test User",
        organisationId: "testorg1",
        userRole: "organisationadmin",
      };
      const isValid = validateUserData(user);
      expect(isValid).to.be.true;
    });

    describe("Validating user details - invalid details", () => {
      it("Incorrect userId - more than 12 characters", () => {
        const user = {
          userId: "johndoe123_432",
          fullName: "John Doe",
          password: "Dev@1234",
          confirmPassword: "Dev@1234",
        };
        const result = validateUserData(user);
        expect(result).to.be.false;
      });
      it("Invalid password", () => {
        const user = {
          userId: "johndoe123_",
          fullName: "John Doe",
          password: "dev1234",
          confirmPassword: "Dev@1234",
        };
        const result = validateUserData(user);
        expect(result).to.be.false;
      });
      it("Mismatch password & confirm password", () => {
        const user = {
          userId: "johndoe123_",
          fullName: "John Doe",
          password: "Dev@1dd234",
          confirmPassword: "Dev@1234",
        };
        const result = validateUserData(user);
        expect(result).to.be.false;
      });
      it("Empty full name", () => {
        const user = {
          userId: "johndoe123_",
          fullName: "",
          password: "Dev@1234",
          confirmPassword: "Dev@1234",
        };
        const result = validateUserData(user);
        expect(result).to.be.false;
      });

      it("Empty password & confirmPassword", () => {
        const user = {
          userId: "johndoe123_",
          fullName: "John Doe",
          password: "",
          confirmPassword: "",
        };
        const result = validateUserData(user);
        expect(result).to.be.false;
      });
    });

    describe("Create user features", () => {
      it("creting a valid user - organisation admin", async () => {
        const user = {
          userId: generateRandomUserId(),
          password: "Test@1234",
          confirmPassword: "Test@1234",
          fullName: "Test User",
          organisationId: "testorg1",
          userRole: "organisationadmin",
        };
        const response = await putCreateUser(user);
        expect(response).to.be.a("object");
        expect(response)
          .to.have.property("message")
          .to.be.equal("User created");
        expect(response).to.have.property("data");
        expect(response?.data).to.be.a("object");
        expect(response?.data).to.have.property("userId");
        expect(response?.data).to.have.property("token");
        expect(response?.data)
          .to.have.property("userRole")
          .that.equals("organisationadmin");
      });

      it("creting a valid user - super admin", async () => {
        const user = {
          userId: generateRandomUserId(),
          password: "Test@1234",
          confirmPassword: "Test@1234",
          fullName: "Test User",
          organisationId: "testorg1",
          userRole: "superadmin",
        };
        const response = await putCreateUser(user);
        expect(response).to.be.a("object");
        expect(response)
          .to.have.property("message")
          .to.be.equal("User created");
        expect(response).to.have.property("data");
        expect(response?.data).to.be.a("object");
        expect(response?.data).to.have.property("userId");
        expect(response?.data).to.have.property("token");
        expect(response?.data)
          .to.have.property("userRole")
          .that.equals("superadmin");
      });

      it("creting a valid user -  enduser", async () => {
        const user = {
          userId: generateRandomUserId(),
          password: "Test@1234",
          confirmPassword: "Test@1234",
          fullName: "Test User",
          organisationId: "testorg1",
          userRole: "enduser",
        };
        const response = await putCreateUser(user);
        expect(response)
          .to.have.property("message")
          .to.be.equal("User created");
        expect(response).to.have.property("data");
        expect(response?.data).to.be.a("object");
        expect(response?.data).to.have.property("userId");
        expect(response?.data).to.have.property("token");
        expect(response?.data)
          .to.have.property("userRole")
          .that.equals("enduser");
      });
    });

    it("getting all organisation users", async () => {
      const response = await getGetAllUsers();
      expect(response).to.be.a("object");
      expect(response.message).to.be.equal("All Users");
      expect(response.data).to.be.a("array");
      expect(response.data.length).to.be.above(0);
    });

    describe("checking userId exists", () => {
      it("userId already exists", async () => {
        const userId = "johndoe123_";
        const response = await postIsUserIdExists(userId);
        expect(response).to.be.a("object");
        expect(response.message).to.be.equal("userId is already in use");
        expect(response.data).to.be.a("object");
        expect(Object.values(response.data).length).to.be.above(1);
      });
      it("userId is available", async () => {
        const userId = generateRandomUserId();
        const response = await postIsUserIdExists(userId);
        expect(response).to.be.a("object");
        expect(response.message).to.be.equal("userId is available");
        expect(response.data).to.be.a("array");
        expect(response.data.length).to.be.equal(0);
      });

      it("Validating userId - valid userId", () => {
        const userId = generateRandomUserId();
        const result = validateUserId(userId);
        expect(result).to.be.true;
      });
      it("Validating userId - invalid userId", () => {
        const userId = "JohhnDooe0222";
        const result = validateUserId(userId);
        expect(result).to.be.false;
      });
    });

    describe("Login Validation", () => {
      it("existing user - valid credentials", async () => {
        const user = {
          email: "johndoe123_",
          password: "JohnDoe@*123",
        };
        const response = await checkPasswordAndLogin(user.email, user.password);

        expect(response).to.be.a("object");
        expect(Object.values(response)).to.have.lengthOf(2);
        expect(response)
          .to.be.haveOwnProperty("message")
          .to.be.equal("Logged in");
        expect(response).to.be.haveOwnProperty("data");
        expect(response.data).to.be.a("object");
        expect(
          Object.values(JSON.stringify(response.data)),
        ).to.have.lengthOf.above(3);
      });
      it("existing user - invalid credentials (password)", async () => {
        const user = {
          email: "johndoe123_",
          password: "JohnDoe5@*123",
        };
        let response = {};
        try {
          response = await checkPasswordAndLogin(user.email, user.password);
        } catch (error) {
          response.name = error.name;
          response.message = error.message;
        }

        expect(response).to.be.a("object");
        expect(response).to.be.haveOwnProperty("name").to.be.equal("AuthError");
        expect(response)
          .to.be.haveOwnProperty("message")
          .to.be.equal("Invalid credentials");
      });

      it("Non - existing user", async () => {
        const user = {
          email: "hello234",
          password: "JohnDoe@*123",
        };
        let response = {};
        try {
          response = await checkPasswordAndLogin(user.email, user.password);
        } catch (error) {
          response.name = error.name;
          response.message = error.message;
        }

        expect(response).to.be.a("object");
        expect(response).to.be.haveOwnProperty("name").to.be.equal("AuthError");
        expect(response)
          .to.be.haveOwnProperty("message")
          .to.be.equal("User does not exists");
      });
    });
  });

  describe("FeatureFlag Features", () => {
    describe("Creating feature flag", () => {
      it("with valid details", async () => {
        const featureFlag = {
          userId: "johndoe123_",
          organisationId: "testorg1",
          featureName: generateRandomUserId(),
          featureStatus: false,
          createdBy: "johndoe123_",
        };
        const response = await addFeatureFlagFeature(featureFlag);
        expect(response).to.be.a("object");
        expect(response)
          .to.have.property("message")
          .to.be.equal("Feature Added!");
      });

      it("invalid featureflag - with missing feature name", async () => {
        const featureFlag = {
          userId: "johndoe123_",
          organisationId: "testorg1",
          featureStatus: false,
          createdBy: "johndoe123_",
        };
        let response = {};
        try {
          response = await addFeatureFlagFeature(featureFlag);
        } catch (error) {
          response.name = error.name;
          response.message = error.message;
        }
        expect(response).to.be.a("object");
        expect(response)
          .to.be.haveOwnProperty("name")
          .to.be.equal("FeatureFlagError");
        expect(response)
          .to.be.haveOwnProperty("message")
          .to.be.equal("Feature cannot be empty");
      });

      it("invalid featureflag - with missing feature", async () => {
        const featureFlag = null;
        let response = {};
        try {
          response = await addFeatureFlagFeature(featureFlag);
        } catch (error) {
          response.name = error.name;
          response.message = error.message;
        }
        expect(response).to.be.a("object");
        expect(response)
          .to.be.haveOwnProperty("name")
          .to.be.equal("FeatureFlagError");
        expect(response)
          .to.be.haveOwnProperty("message")
          .to.be.equal("Feature cannot be empty");
      });

      it("invalid featureflag - with missing feature name", async () => {
        const featureFlag = {
          organisationId: "testorg1",
          featureStatus: false,
          createdBy: "johndoe123_",
        };
        let response = {};
        try {
          response = await addFeatureFlagFeature(featureFlag);
        } catch (error) {
          response.name = error.name;
          response.message = error.message;
        }
        expect(response).to.be.a("object");
        expect(response)
          .to.be.haveOwnProperty("name")
          .to.be.equal("FeatureFlagError");
        expect(response)
          .to.be.haveOwnProperty("message")
          .to.be.equal("Feature cannot be empty");
      });

      it("invalid featureflag - with missing feature organisationId", async () => {
        const featureFlag = {
          userId: "johndoe123_",
          featureName: generateRandomUserId(),
          featureStatus: false,
          createdBy: "johndoe123_",
        };
        let response = {};
        try {
          response = await addFeatureFlagFeature(featureFlag);
        } catch (error) {
          response.name = error.name;
          response.message = error.message;
        }
        expect(response).to.be.a("object");
        expect(response)
          .to.be.haveOwnProperty("name")
          .to.be.equal("FeatureFlagError");
        expect(response)
          .to.be.haveOwnProperty("message")
          .to.be.equal("OrganisationId is required");
      });
    });

    describe("Updating a feature flag", () => {
      before(async () => {
        // Create a feature flag to be used in update test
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

      //   after(async () => {
      //     // Clean up the created feature flag after tests
      //     const response = await deleteFeatureFlagFeature(featureId);
      //     expect(response).to.be.a("object");
      //     expect(response)
      //       .to.have.property("message")
      //       .to.be.equal("Feature deleted");
      //   });
      it("with valid details", async () => {
        const featureFlag = {
          userId: "johndoe123_",
          organisationId: "testorg1",
          featureName: `${generateRandomUserId()} - update`,
          featureStatus: true,
          createdBy: "johndoe123_",
          featureId: featureId,
        };
        const response = await updateFeatureFlagFeature(featureId, featureFlag);
        expect(response).to.be.a("object");
        expect(response)
          .to.have.property("message")
          .to.be.equal("Feature updated");
        expect(response).to.have.property("data");
        expect(response.data).to.be.a("object");
        expect(response.data)
          .to.have.property("featureName")
          .to.be.equal(featureFlag.featureName.toLowerCase());
        expect(response.data)
          .to.have.property("featureStatus")
          .to.be.equal(featureFlag.featureStatus);
      });

      it("with invalid details - missing featureId", async () => {
        const featureFlag = {
          userId: "johndoe123_",
          organisationId: "testorg1",
          featureName: "Test Feature Flag - update",
          featureStatus: true,
          createdBy: "johndoe123_",
          featureId: null,
        };
        let response = {};
        try {
          response = await updateFeatureFlagFeature(
            featureFlag.featureId,
            featureFlag,
          );
        } catch (error) {
          response.name = error.name;
          response.message = error.message;
        }
        expect(response).to.be.a("object");
        expect(response)
          .to.have.property("name")
          .to.be.equal("FeatureFlagError");
        expect(response)
          .to.have.property("message")
          .to.be.equal("FeatureId is required");
      });

      it("with invalid details - missing feature data", async () => {
        let response = {};
        try {
          response = await updateFeatureFlagFeature(featureId, null);
        } catch (error) {
          response.name = error.name;
          response.message = error.message;
        }
        expect(response).to.be.a("object");
        expect(response)
          .to.have.property("name")
          .to.be.equal("FeatureFlagError");
        expect(response)
          .to.have.property("message")
          .to.be.equal("Feature cannot be empty");
      });

      it("with invalid details - non existing featureId", async () => {
        const nonExistingFeatureId = "69a267c4d736594d62f50cb";
        const featureFlag = {
          userId: "johndoe123_",
          organisationId: "testorg1",
          featureName: "Test Feature Flag - update",
          featureStatus: true,
          createdBy: "johndoe123_",
          featureId: nonExistingFeatureId,
        };
        let response = {};
        try {
          response = await updateFeatureFlagFeature(
            nonExistingFeatureId,
            featureFlag,
          );
        } catch (error) {
          response.name = error.name;
          response.message = error.message;
        }

        expect(response).to.be.a("object");
        expect(response).to.have.property("name").to.be.equal("CastError");
        expect(response)
          .to.have.property("message")
          .to.be.equal(
            'Cast to ObjectId failed for value "69a267c4d736594d62f50cb" (type string) at path "featureId" for model "FeatureFlag"',
          );
      });
    });

    describe("Deleting a feature flag", () => {
      before(async () => {
        // Create a feature flag to be used in update test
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

      it("with valid featureFlagId", async () => {
        const response = await deleteFeatureFlagFeature(featureId);
        expect(response).to.be.a("object");
        expect(response)
          .to.have.property("message")
          .to.be.equal("Feature deleted");
        expect(response).to.have.property("data");
        expect(response.data).to.be.a("object");
        expect(response.data).to.have.property("featureId");
      });

      it("with invalid featureFlagId - non existing featureFlagId", async () => {
        const nonExistingFeatureId = "69a267c4d736594d62f50cb";
        let response = {};
        try {
          response = await deleteFeatureFlagFeature(nonExistingFeatureId);
        } catch (error) {
          response.name = error.name;
          response.message = error.message;
        }
        expect(response).to.be.a("object");
        expect(response).to.have.property("name").to.be.equal("CastError");
        expect(response)
          .to.have.property("message")
          .to.be.equal(
            'Cast to ObjectId failed for value "69a267c4d736594d62f50cb" (type string) at path "featureId" for model "FeatureFlag"',
          );
      });
    });

    describe("Getting feature flags for an organisation", () => {
      it("with valid organisationId", async () => {
        const response = await getOrganisationFeatureFlagsFeature("testorg1");
        expect(response).to.be.a("object");
        expect(response)
          .to.have.property("message")
          .to.be.equal("Organisation Features");
        expect(response).to.have.property("data");
        expect(response.data).to.be.a("array");
      });

      it("with invalid organisationId - non existing organisationId", async () => {
        let response = {};
        try {
          response = await getOrganisationFeatureFlagsFeature("nonorg123");
        } catch (error) {
          response.name = error.name;
          response.message = error.message;
        }
        expect(response).to.be.a("object");
        expect(response)
          .to.have.property("name")
          .to.be.equal("FeatureFlagError");
        expect(response)
          .to.have.property("message")
          .to.be.equal("Organisation not found!");
      });

      it("with valid organisationId - no features", async () => {
        let response = {};

        try {
          response = await getOrganisationFeatureFlagsFeature("testorg2");
        } catch (error) {
          response.name = error.name;
          response.message = error.message;
        }
        expect(response).to.be.a("object");
        expect(response)
          .to.have.property("name")
          .to.be.equal("FeatureFlagError");
        expect(response).to.have.property("message").to.be.equal("No Features");
      });
    });
  });

  describe("Organisation Services", () => {
    it("Create an new organisation", async () => {
      const organisation = {
        organisationName: `Test Organisation ${Math.floor(Math.random() * 1000)}`,
        organisationId: generateRandomOrganisationId(),
        organisationAdminId: "testadmin123",
        organisationSuperAdminId: "testsuperadmin",
        status: "active",
      };
      const response = await addOrganisationFeature(organisation);
      expect(response).to.be.a("object");
      expect(response)
        .to.have.property("message")
        .to.be.equal("Organisation Added!");
    });

    describe("Creating new organisation with invalid details", () => {
      it("with empty organisation data", async () => {
        let response = {};
        try {
          response = await addOrganisationFeature(null);
        } catch (error) {
          response.name = error.name;
          response.message = error.message;
        }

        expect(response).to.be.a("object");
        expect(response)
          .to.have.property("name")
          .to.be.equal("OrganisationError");
        expect(response)
          .to.have.property("message")
          .to.be.equal("Organisation data cannot be empty");
      });

      it("with empty organisationName", async () => {
        const organisation = {
          organisationId: generateRandomOrganisationId(),
          organisationAdminId: "testadmin123",
          organisationSuperAdminId: "testsuperadmin",
          status: "active",
        };
        let response = {};
        try {
          response = await addOrganisationFeature(organisation);
        } catch (error) {
          response.name = error.name;
          response.message = error.message;
        }

        expect(response).to.be.a("object");
        expect(response)
          .to.have.property("name")
          .to.be.equal("OrganisationError");
        expect(response)
          .to.have.property("message")
          .to.be.equal("Organisation data cannot be empty");
      });

      it("with empty organisationId", async () => {
        const organisation = {
          organisationName: `Test Organisation ${Math.floor(Math.random() * 1000)}`,
          organisationAdminId: "testadmin123",
          organisationSuperAdminId: "testsuperadmin",
          status: "active",
        };

        let response = {};
        try {
          response = await addOrganisationFeature(organisation);
        } catch (error) {
          response.name = error.name;
          response.message = error.message;
        }

        expect(response).to.be.a("object");
        expect(response)
          .to.have.property("name")
          .to.be.equal("OrganisationError");
        expect(response)
          .to.have.property("message")
          .to.be.equal("Organisation ID is required");
      });

      it("with empty superAdminId", async () => {
        const organisation = {
          organisationName: `Test Organisation ${Math.floor(Math.random() * 1000)}`,
          organisationId: generateRandomOrganisationId(),
          organisationAdminId: "testadmin123",
          status: "active",
        };

        let response = {};
        try {
          response = await addOrganisationFeature(organisation);
        } catch (error) {
          response.name = error.name;
          response.message = error.message;
        }

        expect(response).to.be.a("object");
        expect(response)
          .to.have.property("name")
          .to.be.equal("OrganisationError");
        expect(response)
          .to.have.property("message")
          .to.be.equal("Super Admin ID is required");
      });
    });

    describe("Updating an organisation", () => {
      before(async () => {
        // Create an organisation to be used in update test
        const organisation = {
          organisationName: `Test Organisation ${Math.floor(Math.random() * 1000)}`,
          organisationId: generateRandomOrganisationId(),
          organisationAdminId: "testadmin123",
          organisationSuperAdminId: "testsuperadmin",
          status: "active",
        };
        const createdOrganisation = await addOrganisationFeature(organisation);
        organisationId = createdOrganisation?.data?.organisationId;
      });

      after(async () => {
        await deleteOrganisationFeature(organisationId);
      });

      it("with valid details", async () => {
        const newOrganisationData = {
          organisationName: `Updated Organisation ${Math.floor(Math.random() * 1000)}`,
          status: "inactive",
        };
        const response = await updateOrganisationFeature(
          organisationId,
          newOrganisationData,
        );
        expect(response).to.be.a("object");
        expect(response).to.have.property("data");
        expect(response)
          .to.have.property("message")
          .to.be.equal("Organisation updated");
        expect(response.data)
          .to.have.property("organisationName")
          .to.be.equal(newOrganisationData.organisationName);
        expect(response.data)
          .to.have.property("status")
          .to.be.equal(newOrganisationData.status);
      });

      describe("with invalid details", () => {
        it("with empty organisationData", async () => {
          let response = {};
          try {
            response = await updateOrganisationFeature(organisationId, {});
          } catch (error) {
            response.name = error.name;
            response.message = error.message;
          }
          expect(response).to.be.a("object");
          expect(response)
            .to.have.property("name")
            .to.be.equal("OrganisationError");
          expect(response)
            .to.have.property("message")
            .to.be.equal("Organisation data cannot be empty");
        });

        it("with empty organisationId", async () => {
          const newOrganisationData = {
            organisationName: `Updated Organisation ${Math.floor(Math.random() * 1000)}`,
            status: "inactive",
          };
          let response = {};
          try {
            response = await updateOrganisationFeature(
              null,
              newOrganisationData,
            );
          } catch (error) {
            response.name = error.name;
            response.message = error.message;
          }
          expect(response).to.be.a("object");
          expect(response)
            .to.have.property("name")
            .to.be.equal("OrganisationError");
          expect(response)
            .to.have.property("message")
            .to.be.equal("Organisation Id cannot be empty");
        });

        it("with non existing organisationId", async () => {
          const newOrganisationData = {
            organisationName: `Updated Organisation ${Math.floor(Math.random() * 1000)}`,
            status: "inactive",
          };
          let response = {};
          try {
            response = await updateOrganisationFeature(
              "69a267c4d736594d62f50cb0",
              newOrganisationData,
            );
          } catch (error) {
            response.name = error.name;
            response.message = error.message;
          }
          expect(response).to.be.a("object");
          expect(response)
            .to.have.property("name")
            .to.be.equal("OrganisationError");
          expect(response)
            .to.have.property("message")
            .to.be.equal("Organisation not found!");
        });
      });
    });

    describe("Deleting an organisation", () => {
      before(async () => {
        // Create an organisation to be used in update test
        const organisation = {
          organisationName: `Test Organisation ${Math.floor(Math.random() * 1000)}`,
          organisationId: generateRandomOrganisationId(),
          organisationAdminId: "testadmin123",
          organisationSuperAdminId: "testsuperadmin",
          status: "active",
        };
        const createdOrganisation = await addOrganisationFeature(organisation);
        organisationId = createdOrganisation?.data?.organisationId;
      });

      it("with valid organisationId", async () => {
        const response = await deleteOrganisationFeature(organisationId);
        expect(response).to.be.a("object");
        expect(response)
          .to.have.property("message")
          .to.be.equal("Organisation deleted");
        expect(response).to.have.property("data");
        expect(response.data)
          .to.have.property("organisationId")
          .to.be.equal(organisationId);
      });

      describe("with invalid organisationId", () => {
        it("with empty organisationId", async () => {
          let response = {};
          try {
            response = await deleteOrganisationFeature(null);
          } catch (error) {
            response.name = error.name;
            response.message = error.message;
          }
          expect(response).to.be.a("object");
          expect(response)
            .to.have.property("name")
            .to.be.equal("OrganisationError");
          expect(response)
            .to.have.property("message")
            .to.be.equal("Organisation Id cannot be empty");
        });

        it("with non existing organisationId", async () => {
          let response = {};
          try {
            response = await deleteOrganisationFeature(
              "69a267c4d736594d62f50cb0",
            );
          } catch (error) {
            response.name = error.name;
            response.message = error.message;
          }
          expect(response).to.be.a("object");
          expect(response)
            .to.have.property("name")
            .to.be.equal("OrganisationError");
          expect(response)
            .to.have.property("message")
            .to.be.equal("Organisation not found!");
        });
      });
    });

    describe("Get Organisation details", () => {
      it("with valid organisationId", async () => {
        const response = await getOrganisationDetailsFeature("testorg1");
        expect(response).to.be.a("object");
        expect(response)
          .to.have.property("message")
          .to.be.equal("Organisation Details");
        expect(response.data[0])
          .to.be.a("object")
          .to.have.property("organisationId");
      });

      it("with empty organisationId", async () => {
        let response = {};
        try {
          response = await getOrganisationDetailsFeature(null);
        } catch (error) {
          response.name = error.name;
          response.message = error.message;
        }
        expect(response).to.be.a("object");
        expect(response)
          .to.have.property("name")
          .to.be.equal("OrganisationError");
        expect(response)
          .to.have.property("message")
          .to.be.equal("Organisation Id cannot be empty");
      });

      it("with non existing organisationId", async () => {
        let response = {};
        try {
          response = await getOrganisationDetailsFeature(
            "69a267c4d736594d62f50cb0",
          );
        } catch (error) {
          response.name = error.name;
          response.message = error.message;
        }
        expect(response).to.be.a("object");
        expect(response)
          .to.have.property("name")
          .to.be.equal("OrganisationError");
        expect(response)
          .to.have.property("message")
          .to.be.equal("No Organisation Details");
      });
    });
  });
});
