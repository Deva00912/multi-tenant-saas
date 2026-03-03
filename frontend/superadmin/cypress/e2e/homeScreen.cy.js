/* eslint-disable no-undef */
const cy = window.cy;

let testSuperAdminUserId;
let testSuperAdminpassword;

describe("with Login screen", () => {
  before(() => {
    testSuperAdminUserId = Cypress.env("TEST_SUPERADMIN_USER_ID");
    testSuperAdminpassword = Cypress.env("TEST_SUPERADMIN_PASSWORD");
  });

  beforeEach(() => {
    cy.visit("/login");

    const user1 = {
      userId: testSuperAdminUserId,
      password: testSuperAdminpassword,
    };
    cy.login(user1);
    cy.contains("Logged in").should("be.visible");
    cy.location("pathname").should("eq", "/");
    cy.get('[data-cy="header-title-section"]').should("be.visible");
    cy.get('[data-cy="header-welcome-text-section"]').should("be.visible");
    cy.get('[data-cy="header-logout-button"]').should("be.visible");
  });

  it("should add a organisation with valid details", () => {
    const validOrganisationData = {
      organisationName: `Test Organisaiton ${Math.floor(Math.random() * 1000)}`,
      organisationId: `org${Math.floor(Math.random() * 100000)
        .toString()
        .padStart(5, "0")}`,
      organisationAdminId: "testorgadm_1",
      organisaitonStatus: true,
    };
    cy.get('[data-cy="empty-state-form-create-organisation-button"]')
      .should("be.visible")
      .click();
    cy.get('[data-cy="organisation-name-input-box"]')
      .should("be.visible")
      .type(validOrganisationData?.organisationName);
    cy.get('[data-cy="organisation-id-input-box"]')
      .should("be.visible")
      .type(validOrganisationData?.organisationId);
    cy.get('[data-cy="organisation-admin-id-input-box"]')
      .scrollIntoView()
      .should("be.visible")
      .type(validOrganisationData?.organisationAdminId);
    cy.get('[name="status"]')
      .scrollIntoView()
      .should("be.visible")
      .should("be.checked");
    cy.get('[data-cy="form-cancel-button"]')
      .scrollIntoView()
      .should("be.visible");
    cy.get('[data-cy="create-organisation-button"]')
      .scrollIntoView()
      .should("be.visible")
      .click();

    cy.contains("Organisation Added").should("be.visible");

    cy.get(
      `[data-cy="$org-card-name-${validOrganisationData?.organisationName}"]`,
    )
      .scrollIntoView()
      .should("be.visible");
  });

  it("should validate and give warning for incorrect details of organisation", () => {
    cy.get('[data-cy="empty-state-form-create-organisation-button"]')
      .should("be.visible")
      .click();

    cy.get('[data-cy="organisation-name-input-box"]')
      .scrollIntoView()
      .should("be.visible")
      .clear()
      .type("aa3$2a");
    cy.contains("Organization name is invalid")
      .scrollIntoView()
      .should("be.visible");
    cy.get('[data-cy="organisation-name-input-box"]')
      .scrollIntoView()
      .should("be.visible")
      .clear()
      .type("A@!weh23");
    cy.contains("Organization name is invalid")
      .scrollIntoView()
      .should("be.visible");
    cy.get('[data-cy="organisation-name-input-box"]')
      .scrollIntoView()
      .should("be.visible")
      .clear()
      .type("$(&*^%");
    cy.contains("Organization name is invalid")
      .scrollIntoView()
      .should("be.visible");
    cy.get('[data-cy="organisation-name-input-box"]')
      .scrollIntoView()
      .should("be.visible")
      .clear()
      .type("Abcd sfvaw");
    cy.contains("Organization name is invalid").should("not.exist");

    cy.get('[data-cy="organisation-id-input-box"]')
      .scrollIntoView()
      .should("be.visible")
      .clear()
      .type("aa3$2a");
    cy.contains("Organization ID is invalid")
      .scrollIntoView()
      .should("be.visible");
    cy.get('[data-cy="organisation-id-input-box"]')
      .scrollIntoView()
      .should("be.visible")
      .clear()
      .type("A@!weh23");
    cy.contains("Organization ID is invalid")
      .scrollIntoView()
      .should("be.visible");
    cy.get('[data-cy="organisation-id-input-box"]')
      .scrollIntoView()
      .should("be.visible")
      .clear()
      .type("$(&*^%");
    cy.contains("Organization ID is invalid")
      .scrollIntoView()
      .should("be.visible");
    cy.get('[data-cy="organisation-id-input-box"]')
      .scrollIntoView()
      .should("be.visible")
      .clear()
      .type("testorg1");
    cy.contains("Organization ID is invalid").should("not.exist");
  });

  it("should give warning with adding an duplicating an organisation", () => {
    cy.get('[data-cy="empty-state-form-create-organisation-button"]')
      .should("be.visible")
      .click();
    cy.get('[data-cy="close-x-icon-button"]').should("be.visible");
    cy.get('[data-cy="organisation-name-input-box"]')
      .scrollIntoView()
      .should("be.visible")
      .type("Test Organisation 2");
    cy.get('[data-cy="organisation-id-input-box"]')
      .scrollIntoView()
      .should("be.visible")
      .type("testorg2");
    cy.get('[data-cy="organisation-admin-id-input-box"]')
      .scrollIntoView()
      .scrollIntoView()
      .should("be.visible")
      .type("johndoe123_");
    cy.get('[name="status"]')
      .scrollIntoView()
      .should("be.visible")
      .should("be.checked");
    cy.get('[data-cy="form-cancel-button"]')
      .scrollIntoView()
      .should("be.visible");
    cy.get('[data-cy="create-organisation-button"]')
      .scrollIntoView()
      .should("be.visible")
      .click();
    cy.contains("Organisation already exists").should("be.visible");
  });
});
