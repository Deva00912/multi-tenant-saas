/* eslint-disable no-undef */
const cy = window.cy;

describe("Testing Home screen", () => {
  beforeEach(() => {
    cy.visit("/");
    cy.contains("Feature Flag Check").should("be.visible");
    cy.get('[data-cy="organisation-id-input-box"]').should("be.visible");
    cy.get('[data-cy="feature-name-input-box"]').should("be.visible");
    cy.get('[data-cy="check-feature-button"]')
      .should("be.visible")
      .should("be.disabled");
  });

  it("should check a inactive feature flag with valid details", () => {
    cy.get('[data-cy="organisation-id-input-box"]')
      .scrollIntoView()
      .should("be.visible")
      .type("testorg1");
    cy.get('[data-cy="feature-name-input-box"]')
      .scrollIntoView()
      .should("be.visible")
      .type("water facility");
    cy.get('[data-cy="check-feature-button"]')
      .scrollIntoView()
      .should("be.visible")
      .should("be.enabled")
      .click({ force: true });
    cy.contains(`Feature "water facility" is disabled for your organization.`)
      .scrollIntoView()
      .should("be.visible");
    cy.contains("Feature Disabled").scrollIntoView().should("be.visible");
  });

  it("should give warning for checking feature flag in non-existing organisation", () => {
    cy.get('[data-cy="organisation-id-input-box"]')
      .scrollIntoView()
      .should("be.visible")
      .type("testorg8");
    cy.get('[data-cy="feature-name-input-box"]')
      .scrollIntoView()
      .should("be.visible")
      .type("water 8");
    cy.get('[data-cy="check-feature-button"]')
      .scrollIntoView()
      .should("be.visible")
      .should("be.enabled")
      .click({ force: true });

    cy.contains("Organisation not found!")
      .scrollIntoView()
      .should("be.visible");
  });

  it("should give warning for checking non-existing feature flag in an organisation", () => {
    cy.get('[data-cy="organisation-id-input-box"]')
      .scrollIntoView()
      .should("be.visible")
      .type("testorg1");
    cy.get('[data-cy="feature-name-input-box"]')
      .scrollIntoView()
      .should("be.visible")
      .type("water 8");
    cy.get('[data-cy="check-feature-button"]')
      .scrollIntoView()
      .should("be.visible")
      .should("be.enabled")
      .click({ force: true });

    cy.contains("Feature not found").scrollIntoView().should("be.visible");
  });
});
