const cy = window.cy;
// eslint-disable-next-line
Cypress.Commands.add("register", (user) => {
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
    .should("be.enabled")
    .click({ force: true });
});

// eslint-disable-next-line
Cypress.Commands.add("validate", (data) => {
  data.forEach((field) => {
    cy.get(field.dataCy).clear();

    data
      .filter((obj) => obj.dataCy !== field.dataCy)
      .forEach((obj) => {
        cy.get(obj.dataCy).clear().type(obj.correctValue);
      });

    field.wrongValues.forEach((value) => {
      cy.get(field.dataCy).clear().type(value).get(field.dataCy).clear();
    });
  });
});

// eslint-disable-next-line
Cypress.Commands.add("login", (user) => {
  cy.get("[data-cy=userId]").type(`${user.userId}`);
  cy.get("[data-cy=password]").type(`${user.password}`);
  cy.get('[data-cy="logInButton"]').should("be.visible").click();
});
