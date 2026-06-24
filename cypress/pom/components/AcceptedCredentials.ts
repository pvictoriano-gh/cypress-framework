export class AcceptedCredentials {
  assertAcceptedCredentialsShouldShow() {
    cy.get('[data-test="login-credentials"]').should("be.visible")
  }
}
