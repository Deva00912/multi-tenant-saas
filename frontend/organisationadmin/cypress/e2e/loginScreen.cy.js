/* eslint-disable no-undef */
const cy = window.cy;

let testSuperAdminUserId;
let testSuperAdminpassword;
let testOrganisationAdminUserId;
let testOrganisationAdminPassword;

describe("Testing Login screen", () => {
  before(() => {
    testSuperAdminUserId = Cypress.env("TEST_SUPERADMIN_USER_ID");
    testSuperAdminpassword = Cypress.env("TEST_SUPERADMIN_PASSWORD");
    testOrganisationAdminUserId = Cypress.env("TEST_ORGANISATION_USER_ID");
    testOrganisationAdminPassword = Cypress.env("TEST_ORGANISATION_PASSWORD");
  });
  beforeEach(() => {
    cy.visit("/login");
  });

  it("should login user with organisation admin credentials", () => {
    const user = {
      userId: testOrganisationAdminUserId,
      password: testOrganisationAdminPassword,
    };
    cy.login(user);
    cy.contains("Logged in").should("be.visible");
    cy.location("pathname").should("eq", "/");
  });

  it("should give warning for incorrect password of an valid organisation admin user", () => {
    const user = {
      userId: testOrganisationAdminUserId,
      password: "D#v@1234",
    };
    cy.login(user);
    cy.contains("Invalid credentials").should("be.visible");
  });

  it("should give warning with invalid credentials (userId - invalid)", () => {
    const user = {
      userId: "D#v$ndran012",
      password: "D#v@1234",
    };
    cy.login(user);
    cy.contains("User ID is invalid").should("be.visible");
    cy.contains("Entered details is wrong!").should("be.visible");
  });

  it("should give warning with invalid credentials (password - invalid)", () => {
    const user = {
      userId: testOrganisationAdminUserId,
      password: "erwerDed",
    };
    cy.login(user);
    cy.contains("Entered details is wrong!").should("be.visible");
  });

  it("should give warning for non-existing user - 'User does not exists' ", () => {
    const user = {
      userId: "goku1234_",
      password: "Dev@123433",
    };
    cy.login(user);
    cy.contains("User does not exists").should("be.visible");
  });

  it("should give warning for non-organisationadmin user login", () => {
    const user = {
      userId: testSuperAdminUserId,
      password: testSuperAdminpassword,
    };
    cy.login(user);
    cy.contains("Only Organisation Admins are allowed in this app").should(
      "be.visible",
    );
  });

  it("should logout successfully", () => {
    const user1 = {
      userId: testOrganisationAdminUserId,
      password: testOrganisationAdminPassword,
    };
    cy.login(user1);
    cy.contains("Logged in").should("be.visible");
    cy.location("pathname").should("eq", "/");
    cy.get('[data-cy="header-title-section"]').should("be.visible");
    cy.get('[data-cy="header-welcome-text-section"]').should("be.visible");
    cy.get('[data-cy="header-logout-button"]').should("be.visible").click();
    cy.contains("Logout successfull").should("be.visible");
    cy.location("pathname").should("eq", "/login");
  });
});
