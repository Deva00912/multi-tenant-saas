import {
  generateRandomOrganisationId,
  generateRandomUserId,
  generateReadablePassword,
} from "../../src/Utils/Constant";

/* eslint-disable no-undef */
const cy = window.cy;

describe("Testing Register screen", () => {
  beforeEach(() => {
    cy.visit("/register");
  });

  it.skip("should register and login user with valid organisation admin details", () => {
    const password = generateReadablePassword();
    const user1 = {
      userId: generateRandomUserId(),
      password: password,
      confirmPassword: password,
      organisationId: "org14504",
      //   organisationId: generateRandomOrganisationId(),
      fullName: `Test organisation admin`,
    };
    cy.register(user1);
    cy.contains("User Registered").should("be.visible");
    cy.location("pathname").should("eq", "/");
  });

  it("should give warning with invalid format inputs in the register form", () => {
    //userId validation
    cy.get(`[data-cy=userId]`)
      .scrollIntoView()
      .should("be.visible")
      .clear()
      .type("asds");
    cy.contains("User ID is invalid").scrollIntoView().should("be.visible");
    cy.get(`[data-cy=userId]`)
      .scrollIntoView()
      .should("be.visible")
      .clear()
      .type("as123543_.dsgg567");
    cy.contains("User ID is invalid").scrollIntoView().should("be.visible");
    cy.get(`[data-cy=userId]`)
      .scrollIntoView()
      .should("be.visible")
      .clear()
      .type("as#$@ds");
    cy.contains("User ID is invalid").scrollIntoView().should("be.visible");
    cy.get(`[data-cy=userId]`)
      .scrollIntoView()
      .should("be.visible")
      .clear()
      .type("asds1234");
    cy.contains("User ID is invalid").should("not.exist");
    cy.get(`[data-cy=userId]`)
      .scrollIntoView()
      .should("be.visible")
      .clear()
      .type("asds_234");
    cy.contains("User ID is invalid").should("not.exist");
    cy.get(`[data-cy=userId]`)
      .scrollIntoView()
      .should("be.visible")
      .clear()
      .type("asds.2_4");
    cy.contains("User ID is invalid").should("not.exist");

    //fullName validation
    cy.get(`[data-cy=fullName]`)
      .scrollIntoView()
      .should("be.visible")
      .clear()
      .type("asds23");
    cy.contains("Name is invalid").scrollIntoView().should("be.visible");
    cy.get(`[data-cy=fullName]`)
      .scrollIntoView()
      .should("be.visible")
      .clear()
      .type("asd$%s23");
    cy.contains("Name is invalid").scrollIntoView().should("be.visible");
    cy.get(`[data-cy=fullName]`)
      .scrollIntoView()
      .should("be.visible")
      .clear()
      .type("23");
    cy.contains("Name is invalid").scrollIntoView().should("be.visible");
    cy.get(`[data-cy=fullName]`)
      .scrollIntoView()
      .should("be.visible")
      .clear()
      .type("asds 4567");
    cy.contains("Name is invalid").scrollIntoView().should("be.visible");
    cy.get(`[data-cy=fullName]`)
      .scrollIntoView()
      .should("be.visible")
      .clear()
      .type("abc def");
    cy.contains("Name is invalid").should("not.exist");

    //password validation
    cy.get(`[data-cy=password]`)
      .scrollIntoView()
      .should("be.visible")
      .clear()
      .type("asds23");
    cy.contains("Invalid Password Format")
      .scrollIntoView()
      .should("be.visible");
    cy.get(`[data-cy=password]`)
      .scrollIntoView()
      .should("be.visible")
      .clear()
      .type("asds #$%^&*23");
    cy.contains("Invalid Password Format")
      .scrollIntoView()
      .should("be.visible");
    cy.get(`[data-cy=password]`)
      .scrollIntoView()
      .should("be.visible")
      .clear()
      .type("*(&^%$asds23");
    cy.contains("Invalid Password Format")
      .scrollIntoView()
      .should("be.visible");
    cy.get(`[data-cy=password]`)
      .scrollIntoView()
      .should("be.visible")
      .clear()
      .type("aAASdVSD(*&sds23");
    cy.contains("Invalid Password Format")
      .scrollIntoView()
      .should("be.visible");

    //confirmPassword validaiton
    cy.get(`[data-cy=confirmPassword]`)
      .scrollIntoView()
      .should("be.visible")
      .clear()
      .type("asds23");
    cy.contains("Invalid Password Format")
      .scrollIntoView()
      .should("be.visible");
    cy.get(`[data-cy=confirmPassword]`)
      .scrollIntoView()
      .should("be.visible")
      .clear()
      .type("asds #$%^&*23");
    cy.contains("Invalid Password Format")
      .scrollIntoView()
      .should("be.visible");
    cy.get(`[data-cy=confirmPassword]`)
      .scrollIntoView()
      .should("be.visible")
      .clear()
      .type("*(&^%$asds23");
    cy.contains("Invalid Password Format")
      .scrollIntoView()
      .should("be.visible");
    cy.get(`[data-cy=confirmPassword]`)
      .scrollIntoView()
      .should("be.visible")
      .clear()
      .type("aAASdVSD(*&sds23");
    cy.contains("Invalid Password Format")
      .scrollIntoView()
      .should("be.visible");

    //organisaitonId validaiton
    cy.get('[data-cy="organisationId"]')
      .scrollIntoView()
      .should("be.visible")
      .clear()
      .type("asfe233452345_^");
    cy.contains("Organization ID is invalid")
      .scrollIntoView()
      .should("be.visible");
    cy.get('[data-cy="organisationId"]')
      .scrollIntoView()
      .should("be.visible")
      .clear()
      .type("45_");
    cy.contains("Organization ID is invalid")
      .scrollIntoView()
      .should("be.visible");
    cy.get('[data-cy="organisationId"]')
      .scrollIntoView()
      .should("be.visible")
      .clear()
      .type("asdfasdfasdfasdfasdfassgberbe12e324");
    cy.contains("Organization ID is invalid")
      .scrollIntoView()
      .should("be.visible");
    cy.get('[data-cy="organisationId"]')
      .scrollIntoView()
      .should("be.visible")
      .clear()
      .type("as@#$%^&*(345_^");
    cy.contains("Organization ID is invalid")
      .scrollIntoView()
      .should("be.visible");

    cy.get('[data-cy="registerButton"]')
      .scrollIntoView()
      .should("be.visible")
      .should("not.be.enabled");
  });

  it("should give warning with invalid credentials (mismatch password & confirmPassword)", () => {
    const user = {
      userId: generateRandomUserId(),
      password: generateReadablePassword(),
      confirmPassword: generateReadablePassword(),
      organisationId: "org14504",
      fullName: `Test organisation admin`,
    };
    cy.get(`[data-cy=userId]`).type(`${user.userId}`);
    cy.get(`[data-cy=fullName]`).type(user.fullName);
    cy.get(`[data-cy=password]`).type(user.password);
    cy.get(`[data-cy=confirmPassword]`).type(user.confirmPassword);
    cy.get('[data-cy="organisationId"]')
      .scrollIntoView()
      .should("be.visible")
      .type(user.organisationId);
    cy.get('[data-cy="registerButton"]')
      .scrollIntoView()
      .should("be.visible")
      .should("not.be.enabled");
    // cy.location("pathname").should("eq", "/");
  });

  it("should give warning for registering in non-existing organisation", () => {
    const password = generateReadablePassword();
    const user1 = {
      userId: generateRandomUserId(),
      password: password,
      confirmPassword: password,
      organisationId: generateRandomOrganisationId(),
      fullName: `Test organisation admin`,
    };
    cy.register(user1);
    cy.contains("No Organisation Details").should("be.visible");
  });

  it("should give warning for registering in an organisation already containing organisation admin", () => {
    const password = generateReadablePassword();
    const user1 = {
      userId: generateRandomUserId(),
      password: password,
      confirmPassword: password,
      organisationId: "testorg1",
      fullName: `Test organisation admin`,
    };
    cy.register(user1);
    cy.contains("Organisaiton admin already exists! Contact superadmin").should(
      "be.visible",
    );
  });
});
