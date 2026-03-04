/* eslint-disable no-undef */
const cy = window.cy;

let testOrganisationAdminUserId;
let testOrganisationAdminPassword;

const validFeatureFlagData = {
  featureName: `Test Feature ${Math.floor(Math.random() * 1000)}`,
  featureStatus: true,
};

describe("Testing Home screen", () => {
  before(() => {
    testOrganisationAdminUserId = Cypress.env("TEST_ORGANISATION_USER_ID");
    testOrganisationAdminPassword = Cypress.env("TEST_ORGANISATION_PASSWORD");
  });

  beforeEach(() => {
    cy.visit("/login");

    const user1 = {
      userId: testOrganisationAdminUserId,
      password: testOrganisationAdminPassword,
    };
    cy.login(user1);
    cy.contains("Logged in").should("be.visible");
    cy.location("pathname").should("eq", "/");
    cy.get('[data-cy="header-title-section"]').should("be.visible");
    cy.get('[data-cy="header-welcome-text-section"]').should("be.visible");
    cy.get('[data-cy="header-logout-button"]').should("be.visible");
  });

  it("should add a active feature flag with valid details", () => {
    cy.get('[data-cy="empty-state-create-flag-button"]')
      .should("be.visible")
      .click();
    cy.get('[data-cy="feature-name-input-box"]')
      .should("be.visible")
      .type(validFeatureFlagData?.featureName);
    cy.get('[name="featureStatus"]').should("be.visible").check();
    cy.get('[data-cy="form-cancel-button"]')
      .scrollIntoView()
      .should("be.visible");
    cy.get('[data-cy="create-flag-button"]')
      .scrollIntoView()
      .should("be.visible")
      .click();

    cy.contains("Feature flag Added").should("be.visible");

    cy.get(
      `[data-cy="flag-name-${validFeatureFlagData?.featureName.toLowerCase()}"]`,
    )
      .scrollIntoView()
      .should("be.visible");
  });

  it("should give warning with adding an duplicating an feature flag", () => {
    cy.get('[data-cy="empty-state-create-flag-button"]')
      .should("be.visible")
      .click();
    cy.get('[data-cy="feature-name-input-box"]')
      .should("be.visible")
      .type(validFeatureFlagData?.featureName);
    cy.get('[name="featureStatus"]').should("be.visible").check();
    cy.get('[data-cy="form-cancel-button"]')
      .scrollIntoView()
      .should("be.visible");
    cy.get('[data-cy="create-flag-button"]')
      .scrollIntoView()
      .should("be.visible")
      .click();

    cy.contains("Feature flag already exists Enter correctly").should(
      "be.visible",
    );
  });
});
