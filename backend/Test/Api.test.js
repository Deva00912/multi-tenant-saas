const { organisationRouter } = require("../Routes/Organisation/Organisation");
const {
  generateRandomUserId,
  generateRandomOrganisationId,
} = require("../Services/Utils/Constant");

let chai, expect;

before(async () => {
  // Import chai
  chai = await import("chai");

  // Import chai-http
  const chaiHttpModule = await import("chai-http");
  const chaiHttp = chaiHttpModule.default;

  // Use the plugin - this adds the request method to chai
  chai.use(chaiHttp);

  // Get expect
  expect = chai.expect;
});

const baseUrl = "http://localhost:5000";

const fetchUrl = async (endpoint, method, header, body) => {
  const res = await fetch(`${baseUrl}${endpoint}`, {
    method: method,
    headers: header,
    body: body ? JSON.stringify(body) : null,
  });

  return res;
};

describe("User API", () => {
  describe("Login API", () => {
    it("should login successfully with valid credentials", async () => {
      const res = await fetchUrl(
        "/login/authUserAndLogin",
        "POST",
        {
          "Content-Type": "application/json",
        },
        {
          userId: "johndoe123_",
          password: "JohnDoe@*123",
        },
      );
      const body = await res.json();
      expect(res.status).to.equal(200);
      expect(body).to.have.property("message").equal("Logged in");
    });

    it("should fail login with invalid credentials  - password", async () => {
      const res = await fetchUrl(
        "/login/authUserAndLogin",
        "POST",
        {
          "Content-Type": "application/json",
        },
        {
          userId: "johndoe123_",
          password: "JohnDoe@*1234",
        },
      );
      const body = await res.json();
      expect(res.status).to.equal(400);
      expect(body).to.have.property("ackStatus").equal("completed");
      expect(body).to.have.property("message").equal("Invalid credentials");
    });

    it("should fail login with invalid credentials  - no userId exists", async () => {
      const res = await fetchUrl(
        "/login/authUserAndLogin",
        "POST",
        {
          "Content-Type": "application/json",
        },
        {
          userId: "nouser123",
          password: "NoUser@*123",
        },
      );
      const body = await res.json();
      expect(res.status).to.equal(400);
      expect(body).to.have.property("message").equal("User does not exists");
    });

    it("should fail login with invalid credentials  - empty userId and password", async () => {
      const res = await fetchUrl(
        "/login/authUserAndLogin",
        "POST",
        {
          "Content-Type": "application/json",
        },
        {
          userId: "",
          password: "",
        },
      );
      const body = await res.json();
      expect(res.status).to.equal(400);
      expect(body).to.have.property("ackStatus").equal("failed");
      expect(body).to.have.property("errors").to.be.an("array");
    });
  });

  describe("Register API", () => {
    it("should register successfully with valid details", async () => {
      const res = await fetchUrl(
        "/register/createUser",
        "PUT",
        {
          "Content-Type": "application/json",
        },
        {
          userId: generateRandomUserId(),
          password: "JaneDoe@*123",
          fullName: "Jane Doe",
          confirmPassword: "JaneDoe@*123",
          organisationId: `testorg${Math.floor(Math.random() * 10)}`,
          userRole: "organisationadmin",
        },
      );

      const body = await res.json();
      expect(res.status).to.equal(201);
      expect(body).to.have.property("message").equal("User created");
      expect(body).to.have.property("data");
      expect(body.data).to.have.property("userId");
      expect(body.data).to.have.property("fullName").equal("Jane Doe");
      expect(body.data).to.have.property("organisationId");
      expect(body.data).to.have.property("userRole").equal("organisationadmin");
      expect(body.data).to.have.property("token");
    });

    it("should give error for duplicate userId", async () => {
      const res = await fetchUrl(
        "/register/createUser",
        "PUT",
        {
          "Content-Type": "application/json",
        },
        {
          userId: "johndoe123_",
          password: "JohnDoe@*123",
          fullName: "John Doe",
          confirmPassword: "JohnDoe@*123",
          organisationId: "testorg1",
          userRole: "organisationadmin",
        },
      );

      const body = await res.json();

      expect(res.status).to.equal(400);
      expect(body).to.have.property("message").equal("User already exists");
      expect(body).to.have.property("ackStatus").equal("completed");
    });

    it("should give error for mismatch password and confirmPassword", async () => {
      const res = await fetchUrl(
        "/register/createUser",
        "PUT",
        {
          "Content-Type": "application/json",
        },
        {
          userId: "johndoe1235",
          password: "JohnDo@*123",
          fullName: "John Doe",
          confirmPassword: "JohnDoe@*123",
          organisationId: generateRandomOrganisationId(),
          userRole: "organisationadmin",
        },
      );

      const body = await res.json();
      expect(res.status).to.equal(400);
      expect(body).to.have.property("message").equal("Enter details correctly");
      expect(body).to.have.property("ackStatus").equal("completed");
    });

    it("should give error for empty userId", async () => {
      const res = await fetchUrl(
        "/register/createUser",
        "PUT",
        {
          "Content-Type": "application/json",
        },
        {
          userId: "",
          password: "JohnDoe@*123",
          fullName: "John Doe",
          confirmPassword: "JohnDoe@*123",
          organisationId: generateRandomOrganisationId(),
          userRole: "organisationadmin",
        },
      );

      const body = await res.json();
      expect(res.status).to.equal(400);
      expect(body).to.have.property("errors").to.be.a("array");
      expect(body).to.have.property("ackStatus").equal("failed");
    });
  });

  describe("Get All Users API", () => {
    it("should get all users successfully", async () => {
      const res = await fetchUrl(
        "/register/getUsers",
        "GET",
        {
          "Content-Type": "application/json",
        },
        null,
      );
      const body = await res.json();
      expect(res.status).to.equal(200);
      expect(body).to.have.property("message").equal("All Users");
      expect(body).to.have.property("ackStatus").equal("completed");
      expect(body).to.have.property("data").that.is.an("array");
    });
  });
});

let token = "";
let featureId = "";
let newFeatureData = {};
let newOrganisationData = {};

describe("Feature Flags API", () => {
  describe("adding feature flag API", () => {
    before(async () => {
      const res = await fetchUrl(
        "/login/authUserAndLogin",
        "POST",
        {
          "Content-Type": "application/json",
        },
        {
          userId: "johndoe123_",
          password: "JohnDoe@*123",
        },
      );
      const body = await res.json();
      expect(res.status).to.equal(200);
      expect(body).to.have.property("message").equal("Logged in");
      token = body.data.token;
    });

    it("should add feature flag successfully with valid details", async () => {
      const res = await fetchUrl(
        "/featureFlags/addFeatureFlag",
        "PUT",
        {
          "Content-Type": "application/json",
          "x-access-token": token,
        },
        {
          userId: "johndoe123_",
          organisationId: "testorg1",
          featureName: `Test Feature Flag ${Math.floor(Math.random() * 1000)}`,
          featureStatus: false,
          createdBy: "johndoe123_",
        },
      );
      const body = await res.json();
      expect(res.status).to.equal(201);
      expect(body).to.have.property("ackStatus").equal("completed");
      expect(body).to.have.property("message").equal("Feature Added!");
    });

    it("should give error for duplication of feature flag in same organisation", async () => {
      const res = await fetchUrl(
        "/featureFlags/addFeatureFlag",
        "PUT",
        {
          "Content-Type": "application/json",
          "x-access-token": token,
        },
        {
          userId: "johndoe123_",
          organisationId: "testorg1",
          featureName: `Water Facility`,
          featureStatus: false,
          createdBy: "johndoe123_",
        },
      );
      const body = await res.json();
      expect(res.status).to.equal(400);
      expect(body)
        .to.have.property("message")
        .equal("Feature flag already exists");
    });

    it("should give error for empty feature data", async () => {
      const res = await fetchUrl(
        "/featureFlags/addFeatureFlag",
        "PUT",
        { "Content-Type": "application/json", "x-access-token": token },
        {},
      );
      const body = await res.json();
      expect(res.status).to.equal(400);
      expect(body).to.have.property("errors").to.be.a("array");
    });

    it("should give error for missing feature name in feature data", async () => {
      const res = await fetchUrl(
        "/featureFlags/addFeatureFlag",
        "PUT",
        { "Content-Type": "application/json", "x-access-token": token },
        {
          userId: "johndoe123_",
          organisationId: "testorg1",
          featureStatus: false,
          createdBy: "johndoe123_",
        },
      );
      const body = await res.json();
      expect(res.status).to.equal(400);
      expect(body).to.have.property("errors").to.be.a("array");
    });

    it("should give error for missing organisationId", async () => {
      const res = await fetchUrl(
        "/featureFlags/addFeatureFlag",
        "PUT",
        { "Content-Type": "application/json", "x-access-token": token },
        {
          userId: "johndoe123_",
          featureName: `Test Feature Flag ${Math.floor(Math.random() * 1000)}`,
          featureStatus: false,
          createdBy: "johndoe123_",
        },
      );
      const body = await res.json();
      expect(res.status).to.equal(400);
      expect(body).to.have.property("errors").to.be.a("array");
    });

    it("should give error for missing userId", async () => {
      const res = await fetchUrl(
        "/featureFlags/addFeatureFlag",
        "PUT",
        { "Content-Type": "application/json", "x-access-token": token },
        {
          organisationId: "testorg1",
          featureName: `Test Feature Flag ${Math.floor(Math.random() * 1000)}`,
          featureStatus: false,
          createdBy: "johndoe123_",
        },
      );
      const body = await res.json();
      expect(res.status).to.equal(400);
      expect(body).to.have.property("errors").to.be.a("array");
    });
  });

  describe("updating feature flag API", () => {
    before(async () => {
      //Login operation
      const loginRes = await fetchUrl(
        "/login/authUserAndLogin",
        "POST",
        {
          "Content-Type": "application/json",
        },
        {
          userId: "johndoe123_",
          password: "JohnDoe@*123",
        },
      );
      const loginBody = await loginRes.json();
      expect(loginRes.status).to.equal(200);
      expect(loginBody).to.have.property("message").equal("Logged in");
      token = loginBody.data.token;

      //adding feature flag to be updated later
      const addFeatureFlagRes = await fetchUrl(
        "/featureFlags/addFeatureFlag",
        "PUT",
        {
          "Content-Type": "application/json",
          "x-access-token": token,
        },
        {
          userId: "johndoe123_",
          organisationId: "testorg1",
          featureName: `New Feature Flag ${Math.floor(Math.random() * 1000)}`,
          featureStatus: false,
          createdBy: "johndoe123_",
        },
      );
      const addFeatureFlagBody = await addFeatureFlagRes.json();

      expect(addFeatureFlagRes.status).to.equal(201);
      expect(addFeatureFlagBody)
        .to.have.property("ackStatus")
        .equal("completed");
      expect(addFeatureFlagBody)
        .to.have.property("message")
        .equal("Feature Added!");
      featureId = addFeatureFlagBody.data.featureId;
      newFeatureData = { ...addFeatureFlagBody.data };
    });

    it("should update feature flag successfully", async () => {
      newFeatureData["featureName"] =
        `new update-${Math.floor(Math.random() * 1000)}`;
      newFeatureData["featureStatus"] = true;
      const res = await fetchUrl(
        "/featureFlags/updateFeatureFlag",
        "PATCH",
        {
          "Content-Type": "application/json",
          "x-access-token": token,
        },
        newFeatureData,
      );

      const body = await res.json();
      expect(res.status).to.equal(200);
      expect(body).to.have.property("message").equal("Feature updated");
      expect(body).to.have.property("data").to.be.a("object");
      expect(body.data).to.have.property("featureStatus").that.to.be.true;
    });

    it("should give error for empty featureId ", async () => {
      const res = await fetchUrl(
        "/featureFlags/updateFeatureFlag",
        "PATCH",
        {
          "Content-Type": "application/json",
          "x-access-token": token,
        },
        {
          userId: "johndoe123_",
          organisationId: "testorg1",
          featureName: `new update - ${Math.floor(Math.random() * 100)}`,
          featureStatus: true,
          createdBy: "johndoe123_",
        },
      );
      const body = await res.json();
      expect(res.status).to.equal(400);
      expect(body).to.have.property("errors").to.be.a("array");
    });

    it("should give error for empty updatingFeatureData", async () => {
      const res = await fetchUrl(
        "/featureFlags/updateFeatureFlag",
        "PATCH",
        {
          "Content-Type": "application/json",
          "x-access-token": token,
        },
        {},
      );
      const body = await res.json();
      expect(res.status).to.equal(400);
      expect(body).to.have.property("ackStatus").equal("failed");
      expect(body).to.have.property("errors").to.be.a("array");
    });

    it("should give error for updating non-existing feature", async () => {
      const res = await fetchUrl(
        "/featureFlags/updateFeatureFlag",
        "PATCH",
        {
          "Content-Type": "application/json",
          "x-access-token": token,
        },
        {
          userId: "johndoe123_",
          organisationId: "testorg1",
          featureName: `new update - ${Math.floor(Math.random() * 100)}`,
          featureStatus: true,
          createdBy: "johndoe123_",
          createdAt: newFeatureData["createdAt"],
          updatedAt: newFeatureData["updatedAt"],
          featureId: "69a267c4d736594d62f50cb0",
        },
      );
      const body = await res.json();
      expect(res.status).to.equal(400);
      expect(body).to.have.property("message").equal("Feature not found!");
      expect(body).to.have.property("ackStatus").that.to.be.equal("completed");
    });
  });

  describe("deleting feature flag API", () => {
    before(async () => {
      //Login operation
      const loginRes = await fetchUrl(
        "/login/authUserAndLogin",
        "POST",
        {
          "Content-Type": "application/json",
        },
        {
          userId: "johndoe123_",
          password: "JohnDoe@*123",
        },
      );
      const loginBody = await loginRes.json();
      expect(loginRes.status).to.equal(200);
      expect(loginBody).to.have.property("message").equal("Logged in");
      token = loginBody.data.token;

      //adding feature flag to be updated later
      const addFeatureFlagRes = await fetchUrl(
        "/featureFlags/addFeatureFlag",
        "PUT",
        {
          "Content-Type": "application/json",
          "x-access-token": token,
        },
        {
          userId: "johndoe123_",
          organisationId: "testorg1",
          featureName: `New Feature Flag ${Math.floor(Math.random() * 1000)}`,
          featureStatus: false,
          createdBy: "johndoe123_",
        },
      );
      const addFeatureFlagBody = await addFeatureFlagRes.json();
      expect(addFeatureFlagRes.status).to.equal(201);
      expect(addFeatureFlagBody)
        .to.have.property("ackStatus")
        .equal("completed");
      expect(addFeatureFlagBody)
        .to.have.property("message")
        .equal("Feature Added!");
      featureId = addFeatureFlagBody.data.featureId;
    });

    it("should delete an valid existing feature", async () => {
      const res = await fetchUrl(
        `/featureFlags/deleteFeatureFlag/${featureId}`,
        "DELETE",
        {
          "Content-Type": "application/json",
          "x-access-token": token,
        },
        null,
      );

      const body = await res.json();
      expect(res.status).to.be.equal(200);
      expect(body).to.be.a("object");
      expect(body).to.have.property("ackStatus").to.be.equal("completed");
      expect(body).to.have.property("message").to.be.equal("Feature deleted");
      expect(body).to.have.property("data").to.be.a("object");
    });

    it("should give error for deleting an empty featureId", async () => {
      const res = await fetchUrl(
        `/featureFlags/deleteFeatureFlag/`,
        "DELETE",
        {
          "Content-Type": "application/json",
          "x-access-token": token,
        },
        null,
      );

      const body = await res.json();
      expect(res.status).to.be.equal(404);
      expect(body).to.be.a("object");
      expect(body).to.have.property("error").that.is.a("string");
      expect(body.error).to.equal("Route not found");
    });

    it("should give error for deleting an non-existing featureflag", async () => {
      const res = await fetchUrl(
        `/featureFlags/deleteFeatureFlag/69a267c4d736594d62f50cb0`,
        "DELETE",
        {
          "Content-Type": "application/json",
          "x-access-token": token,
        },
        null,
      );

      const body = await res.json();
      expect(res.status).to.be.equal(400);
      expect(body).to.be.a("object");
      expect(body).to.have.property("ackStatus").to.be.equal("completed");
      expect(body)
        .to.have.property("message")
        .to.be.equal("Feature not found!");
    });
  });

  describe("getting feature flags for an organisation API", () => {
    before(async () => {
      //Login operation
      const loginRes = await fetchUrl(
        "/login/authUserAndLogin",
        "POST",
        {
          "Content-Type": "application/json",
        },
        {
          userId: "johndoe123_",
          password: "JohnDoe@*123",
        },
      );
      const loginBody = await loginRes.json();
      expect(loginRes.status).to.equal(200);
      expect(loginBody).to.have.property("message").equal("Logged in");
      token = loginBody.data.token;
    });

    it("should get featureFlags for a valid existing  organisationId", async () => {
      const res = await fetchUrl(
        "/featureFlags/findOrganisationFeatureFlags",
        "POST",
        {
          "Content-Type": "application/json",
          "x-access-token": token,
        },
        {
          organisationId: "testorg1",
        },
      );
      const body = await res.json();
      expect(res.status).to.equal(200);
      expect(body).to.have.property("ackStatus").equal("completed");
      expect(body).to.have.property("message").equal("Organisation Features");
      expect(body)
        .to.have.property("data")
        .to.be.a("array")
        .to.have.lengthOf.above(0);
    });

    it("should give error for non-existing  organisationId", async () => {
      const res = await fetchUrl(
        "/featureFlags/findOrganisationFeatureFlags",
        "POST",
        {
          "Content-Type": "application/json",
          "x-access-token": token,
        },
        {
          organisationId: "69a267c4d736594d62f50cb0",
        },
      );
      const body = await res.json();
      expect(res.status).to.equal(400);
      expect(body).to.have.property("ackStatus").equal("completed");
      expect(body).to.have.property("message").equal("Organisation not found!");
      expect(body)
        .to.have.property("data")
        .to.be.a("array")
        .to.have.lengthOf(0);
    });

    it("should give error for empty organisationId", async () => {
      const res = await fetchUrl(
        "/featureFlags/findOrganisationFeatureFlags",
        "POST",
        {
          "Content-Type": "application/json",
          "x-access-token": token,
        },
        {
          organisationId: null,
        },
      );
      const body = await res.json();
      expect(res.status).to.equal(400);
      expect(body).to.have.property("ackStatus").equal("completed");
      expect(body)
        .to.have.property("message")
        .equal("OrganisationId is required");
      expect(body)
        .to.have.property("data")
        .to.be.a("array")
        .to.have.lengthOf(0);
    });

    it("should give error for no features in a existing  organisationId", async () => {
      const res = await fetchUrl(
        "/featureFlags/findOrganisationFeatureFlags",
        "POST",
        {
          "Content-Type": "application/json",
          "x-access-token": token,
        },
        {
          organisationId: "testorg2",
        },
      );
      const body = await res.json();
      expect(res.status).to.equal(400);
      expect(body).to.have.property("ackStatus").equal("completed");
      expect(body).to.have.property("message").equal("No Features");
      expect(body)
        .to.have.property("data")
        .to.be.a("array")
        .to.have.lengthOf(0);
    });
  });
});

describe("Organisation API", () => {
  describe("Adding a organisation", () => {
    before(async () => {
      //Login operation
      const loginRes = await fetchUrl(
        "/login/authUserAndLogin",
        "POST",
        {
          "Content-Type": "application/json",
        },
        {
          userId: "johndoe123_",
          password: "JohnDoe@*123",
        },
      );
      const loginBody = await loginRes.json();
      expect(loginRes.status).to.equal(200);
      expect(loginBody).to.have.property("message").equal("Logged in");
      token = loginBody.data.token;
    });

    it("should add a organisation with valid details", async () => {
      const newOrganisation = {
        organisationId: `org${Math.floor(Math.random() * 100000)
          .toString()
          .padStart(5, "0")}`,
        organisationName: `org${Date.now().toString().slice(-9)}`,
        organisationAdminId: "",
        organisationSuperAdminId: "johndoe123_",
        status: "active",
      };
      const res = await fetchUrl(
        "/organisation/addOrganisation",
        "PUT",
        {
          "Content-Type": "application/json",
          "x-access-token": token,
        },
        newOrganisation,
      );

      const body = await res.json();
      expect(res.status).to.be.equal(201);
      expect(body).to.be.a("object");
      expect(body).to.have.property("ackStatus").to.equal("completed");
      expect(body).to.have.property("message").to.equal("Organisation Added!");
      expect(body).to.have.property("data").to.be.a("object");
    });

    it("should give error for empty organisation data", async () => {
      const res = await fetchUrl(
        "/organisation/addOrganisation",
        "PUT",
        {
          "Content-Type": "application/json",
          "x-access-token": token,
        },
        {},
      );

      const body = await res.json();
      expect(res.status).to.be.equal(400);
      expect(body).to.be.a("object");
      expect(body).to.have.property("ackStatus").to.equal("failed");
      expect(body).to.have.property("errors").to.be.a("array");
      expect(body.errors).to.have.lengthOf.above(0);
    });

    it("should give error for empty organisation name", async () => {
      const res = await fetchUrl(
        "/organisation/addOrganisation",
        "PUT",
        {
          "Content-Type": "application/json",
          "x-access-token": token,
        },
        {
          organisationId: generateRandomUserId(),
          organisationAdminId: "",
          organisationSuperAdminId: "johndoe123_",
          status: "active",
        },
      );

      const body = await res.json();
      expect(res.status).to.be.equal(400);
      expect(body).to.be.a("object");
      expect(body).to.have.property("ackStatus").to.equal("failed");
      expect(body).to.have.property("errors").to.be.a("array");
      expect(body.errors).to.have.lengthOf.above(0);
    });

    it("should give error for empty organisation superAdminId", async () => {
      const res = await fetchUrl(
        "/organisation/addOrganisation",
        "PUT",
        {
          "Content-Type": "application/json",
          "x-access-token": token,
        },
        {
          organisationId: generateRandomUserId(),
          organisationName: generateRandomUserId(),
          organisationAdminId: "",
          status: "active",
        },
      );

      const body = await res.json();
      expect(res.status).to.be.equal(400);
      expect(body).to.be.a("object");
      expect(body).to.have.property("ackStatus").to.equal("failed");
      expect(body).to.have.property("errors").to.be.a("array");
      expect(body.errors).to.have.lengthOf.above(0);
    });

    it("should give error for empty organisationId", async () => {
      const res = await fetchUrl(
        "/organisation/addOrganisation",
        "PUT",
        {
          "Content-Type": "application/json",
          "x-access-token": token,
        },
        {
          organisationName: generateRandomUserId(),
          organisationAdminId: "",
          organisationSuperAdminId: "johndoe123_",
          status: "active",
        },
      );

      const body = await res.json();
      expect(res.status).to.be.equal(400);
      expect(body).to.be.a("object");
      expect(body).to.have.property("ackStatus").to.equal("failed");
      expect(body).to.have.property("errors").to.be.a("array");
      expect(body.errors).to.have.lengthOf.above(0);
    });
  });

  describe("Updating a organisation", () => {
    before(async () => {
      //Login operation
      const loginRes = await fetchUrl(
        "/login/authUserAndLogin",
        "POST",
        {
          "Content-Type": "application/json",
        },
        {
          userId: "johndoe123_",
          password: "JohnDoe@*123",
        },
      );
      const loginBody = await loginRes.json();
      expect(loginRes.status).to.equal(200);
      expect(loginBody).to.have.property("message").equal("Logged in");
      token = loginBody.data.token;
    });
    beforeEach(async () => {
      //adding a organisation to update later
      const newOrganisation = {
        organisationId: `org${Math.floor(Math.random() * 100000)
          .toString()
          .padStart(5, "0")}`,
        organisationName: `org${Date.now().toString().slice(-9)}`,
        organisationAdminId: "",
        organisationSuperAdminId: "johndoe123_",
        status: "active",
      };
      const AddOrgres = await fetchUrl(
        "/organisation/addOrganisation",
        "PUT",
        {
          "Content-Type": "application/json",
          "x-access-token": token,
        },
        newOrganisation,
      );

      const addOrgResbody = await AddOrgres.json();
      expect(AddOrgres.status).to.be.equal(201);
      expect(addOrgResbody).to.be.a("object");
      expect(addOrgResbody).to.have.property("ackStatus").to.equal("completed");
      expect(addOrgResbody)
        .to.have.property("message")
        .to.equal("Organisation Added!");
      expect(addOrgResbody).to.have.property("data").to.be.a("object");

      newOrganisationData = { ...addOrgResbody.data };
    });

    afterEach(async () => {
      // Skip deletion if organisationId was modified to null/undefined
      if (!newOrganisationData?.organisationId) {
        return;
      }
      const delteOrgres = await fetchUrl(
        `/organisation/deleteOrganisation/${newOrganisationData?.organisationId}`,
        "DELETE",
        {
          "Content-Type": "application/json",
          "x-access-token": token,
        },
        null,
      );
      const body = await delteOrgres.json();
      expect(delteOrgres.status).to.equal(200);
      expect(body).to.be.a("object");
      expect(body).to.have.property("ackStatus").to.equal("completed");
      expect(body).to.have.property("data").to.be.a("object");
    });

    it("should update an valid existing organisation successfully", async () => {
      newOrganisationData["organisationName"] =
        `org${Date.now().toString().slice(-9)}`;
      const res = await fetchUrl(
        "/organisation/updateOrganisation",
        "PATCH",
        {
          "Content-Type": "application/json",
          "x-access-token": token,
        },
        newOrganisationData,
      );

      const body = await res.json();
      expect(res.status).to.equal(200);
      expect(body).to.be.a("object");
      expect(body).to.have.property("ackStatus").to.equal("completed");
      expect(body).to.have.property("message").to.equal("Organisation updated");
      expect(body).to.have.property("data").to.be.a("object");
    });

    it("should give error for missing organisationId", async () => {
      const testData = { ...newOrganisationData };
      testData["organisationId"] = null;
      const res = await fetchUrl(
        "/organisation/updateOrganisation",
        "PATCH",
        {
          "Content-Type": "application/json",
          "x-access-token": token,
        },
        testData,
      );

      const body = await res.json();
      expect(res.status).to.equal(400);
      expect(body).to.be.a("object");
      expect(body).to.have.property("ackStatus").to.equal("failed");
      expect(body).to.have.property("errors").to.be.a("array");
      expect(body.errors).to.have.lengthOf.above(0);
    });

    it("should give error for empty newOrganisationData", async () => {
      const res = await fetchUrl(
        "/organisation/updateOrganisation",
        "PATCH",
        {
          "Content-Type": "application/json",
          "x-access-token": token,
        },
        {},
      );

      const body = await res.json();
      expect(res.status).to.equal(400);
      expect(body).to.be.a("object");
      expect(body).to.have.property("ackStatus").to.equal("failed");
      expect(body).to.have.property("errors").to.be.a("array");
      expect(body.errors).to.have.lengthOf.above(0);
    });

    it("should give error for non-existing organisation", async () => {
      const testData = { ...newOrganisationData };
      testData["organisationId"] = "69a267c4d736594d62f50cb0";
      const res = await fetchUrl(
        "/organisation/updateOrganisation",
        "PATCH",
        {
          "Content-Type": "application/json",
          "x-access-token": token,
        },
        testData,
      );

      const body = await res.json();
      expect(res.status).to.equal(400);
      expect(body).to.be.a("object");
      expect(body).to.have.property("ackStatus").to.equal("failed");
      expect(body).to.have.property("errors").to.be.a("array");
      expect(body.errors).to.have.lengthOf.above(0);
    });
  });

  describe("Deleting a organisation", () => {
    before(async () => {
      //Login operation
      const loginRes = await fetchUrl(
        "/login/authUserAndLogin",
        "POST",
        {
          "Content-Type": "application/json",
        },
        {
          userId: "johndoe123_",
          password: "JohnDoe@*123",
        },
      );
      const loginBody = await loginRes.json();
      expect(loginRes.status).to.equal(200);
      expect(loginBody).to.have.property("message").equal("Logged in");
      token = loginBody.data.token;

      const AddOrgres = await fetchUrl(
        "/organisation/addOrganisation",
        "PUT",
        {
          "Content-Type": "application/json",
          "x-access-token": token,
        },
        {
          organisationId: `org${Math.floor(Math.random() * 100000)
            .toString()
            .padStart(5, "0")}`,
          organisationName: `org${Date.now().toString().slice(-9)}`,
          organisationAdminId: "",
          organisationSuperAdminId: "johndoe123_",
          status: "active",
        },
      );

      const addOrgResbody = await AddOrgres.json();
      expect(AddOrgres.status).to.be.equal(201);
      expect(addOrgResbody).to.be.a("object");
      expect(addOrgResbody).to.have.property("ackStatus").to.equal("completed");
      expect(addOrgResbody)
        .to.have.property("message")
        .to.equal("Organisation Added!");
      expect(addOrgResbody).to.have.property("data").to.be.a("object");

      newOrganisationData = { ...addOrgResbody.data };
    });

    it("should delete an valid existing organisation", async () => {
      const delteOrgres = await fetchUrl(
        `/organisation/deleteOrganisation/${newOrganisationData?.organisationId}`,
        "DELETE",
        {
          "Content-Type": "application/json",
          "x-access-token": token,
        },
        null,
      );
      const body = await delteOrgres.json();
      expect(delteOrgres.status).to.equal(200);
      expect(body).to.be.a("object");
      expect(body).to.have.property("ackStatus").to.equal("completed");
      expect(body).to.have.property("message").to.equal("Organisation deleted");
      expect(body).to.have.property("data").to.be.a("object");
    });

    it("should give error for empty organisationId", async () => {
      const delteOrgres = await fetchUrl(
        `/organisation/deleteOrganisation/`,
        "DELETE",
        {
          "Content-Type": "application/json",
          "x-access-token": token,
        },
        null,
      );
      const body = await delteOrgres.json();
      expect(delteOrgres.status).to.equal(404);
      expect(body).to.be.a("object");
      expect(body).to.have.property("error").that.is.a("string");
      expect(body.error).to.equal("Route not found");
    });

    it("should give error for non-existing organisation", async () => {
      const delteOrgres = await fetchUrl(
        `/organisation/deleteOrganisation/69a267c4d736594d62f50cb0`,
        "DELETE",
        {
          "Content-Type": "application/json",
          "x-access-token": token,
        },
        null,
      );
      const body = await delteOrgres.json();
      expect(delteOrgres.status).to.equal(400);
      expect(body).to.be.a("object");
      expect(body).to.have.property("ackStatus").to.equal("completed");
      expect(body)
        .to.have.property("message")
        .to.equal("Organisation not found!");
    });
  });

  describe("Checking organisation ID", () => {
    let testOrganisationId = "";

    before(async () => {
      // Login operation
      const loginRes = await fetchUrl(
        "/login/authUserAndLogin",
        "POST",
        {
          "Content-Type": "application/json",
        },
        {
          userId: "johndoe123_",
          password: "JohnDoe@*123",
        },
      );
      const loginBody = await loginRes.json();
      expect(loginRes.status).to.equal(200);
      expect(loginBody).to.have.property("message").equal("Logged in");
      token = loginBody.data.token;

      // Create an organisation to check
      const newOrganisation = {
        organisationId: `org${Math.floor(Math.random() * 100000)
          .toString()
          .padStart(5, "0")}`,
        organisationName: `org${Date.now().toString().slice(-9)}`,
        organisationAdminId: "",
        organisationSuperAdminId: "johndoe123_",
        status: "active",
      };
      const AddOrgres = await fetchUrl(
        "/organisation/addOrganisation",
        "PUT",
        {
          "Content-Type": "application/json",
          "x-access-token": token,
        },
        newOrganisation,
      );

      const addOrgResbody = await AddOrgres.json();
      expect(AddOrgres.status).to.be.equal(201);
      testOrganisationId = addOrgResbody.data.organisationId;
    });

    it("should get organisation details for valid existing organisationId", async () => {
      const res = await fetchUrl(
        "/organisation/checkOrganisationId/",
        "POST",
        {
          "Content-Type": "application/json",
          "x-access-token": token,
        },
        {
          organisationId: testOrganisationId,
        },
      );

      const body = await res.json();
      expect(res.status).to.equal(200);
      expect(body).to.be.a("object");
      expect(body).to.have.property("ackStatus").to.equal("completed");
      expect(body)
        .to.have.property("data")
        .to.be.a("array")
        .with.lengthOf.above(0);
      expect(body.data[0]).to.have.property("organisationId");
    });

    it("should give error for non-existing organisationId", async () => {
      const res = await fetchUrl(
        "/organisation/checkOrganisationId/",
        "POST",
        {
          "Content-Type": "application/json",
          "x-access-token": token,
        },
        {
          organisationId: "69a267c4d736594d62f50cb0",
        },
      );

      const body = await res.json();
      expect(res.status).to.equal(400);
      expect(body).to.be.a("object");
      expect(body).to.have.property("ackStatus").to.equal("failed");
    });

    it("should give error for empty organisationId", async () => {
      const res = await fetchUrl(
        "/organisation/checkOrganisationId/",
        "POST",
        {
          "Content-Type": "application/json",
          "x-access-token": token,
        },
        {
          organisationId: "",
        },
      );

      const body = await res.json();
      expect(res.status).to.equal(400);
      expect(body).to.be.a("object");
      expect(body).to.have.property("ackStatus").to.equal("failed");
      expect(body).to.have.property("errors").to.be.a("array");
      expect(body.errors).to.have.lengthOf.above(0);
    });
  });
});
